"use server";

import { headers } from "next/headers";
import { kickQueue } from "@/lib/queue/kick";
import { z } from "zod";
import { db } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";
import { fail, ok, str, toActionError, type ActionState } from "@/lib/action-state";
import { ingestApplication } from "@/lib/services/pipeline";
import { UploadError } from "@/lib/services/documents";
import { requestCallNow, scheduleCall, InterviewError } from "@/lib/services/interviews";
import { bookSlot, SchedulingError } from "@/lib/services/scheduling";
import { anonymizeCandidate } from "@/lib/services/privacy";
import { getT } from "@/lib/i18n";
import { CONTACT_EMAIL, SITE_ONLY } from "@/lib/site";

async function ip() {
  return (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
}

const DEMO_TEXT = {
  de: {
    tooMany: "Zu viele Anfragen. Bitte später erneut versuchen.", name: "Bitte geben Sie Ihren Namen ein.", email: "Bitte geben Sie eine gültige geschäftliche E-Mail ein.",
    company: "Bitte geben Sie Ihre Firma ein.", failed: (to: string) => `Die Anfrage konnte gerade nicht gesendet werden. Bitte schreiben Sie uns direkt an ${to}.`,
    thanks: "Vielen Dank! Wir melden uns innert eines Arbeitstags für einen Demo-Termin.",
  },
  fr: {
    tooMany: "Trop de demandes. Veuillez réessayer plus tard.", name: "Veuillez indiquer votre nom.", email: "Veuillez indiquer une adresse e-mail professionnelle valide.",
    company: "Veuillez indiquer votre entreprise.", failed: (to: string) => `La demande n’a pas pu être envoyée. Écrivez-nous directement à ${to}.`,
    thanks: "Merci beaucoup ! Nous vous recontactons dans un délai d’un jour ouvrable pour fixer la démo.",
  },
};

export async function requestDemo(_: ActionState, fd: FormData): Promise<ActionState> {
  // the French demo page sends lang=fr: messages in French, and the team sees it in the e-mail
  const lang = str(fd, "lang") === "fr" ? "fr" : "de";
  const t = DEMO_TEXT[lang];
  try {
    if (!rateLimit(`demo:${await ip()}`, 5, 3600_000).ok) return fail(t.tooMany);
    const data = z
      .object({
        name: z.string().min(2, t.name),
        email: z.string().email(t.email),
        company: z.string().min(2, t.company),
        employees: z.string().optional(),
        phone: z.string().optional(),
        message: z.string().max(2000).optional(),
      })
      .parse({ name: str(fd, "name"), email: str(fd, "email"), company: str(fd, "company"), employees: str(fd, "employees"), phone: str(fd, "phone"), message: str(fd, "message") });
    // Website-only deployment has no database: the request then goes out by e-mail only.
    let saved = false;
    if (!SITE_ONLY) {
      await db.lead.create({ data: lang === "fr" ? { ...data, message: `[Französisch] ${data.message ?? ""}`.trim() } : data });
      saved = true;
    }
    const mailed = await notifyLead(data, lang);
    if (!saved && !mailed) return fail(t.failed(CONTACT_EMAIL));
    return ok(t.thanks);
  } catch (e) {
    return toActionError(e);
  }
}

/** E-mails a demo request to the Recruit24 team via Resend (LEAD_EMAIL_TO, RESEND_API_KEY, EMAIL_FROM). */
async function notifyLead(d: { name: string; email: string; company: string; employees?: string; phone?: string; message?: string }, lang: "de" | "fr" = "de") {
  const key = process.env.RESEND_API_KEY, to = process.env.LEAD_EMAIL_TO;
  if (!key || !to) return false;
  const text = [...(lang === "fr" ? ["Anfrage über die französische Website – bitte auf Französisch antworten.", ""] : []), `Name: ${d.name}`, `Firma: ${d.company}`, `E-Mail: ${d.email}`, `Telefon: ${d.phone || "–"}`, `Mitarbeitende: ${d.employees || "–"}`, "", d.message || "(keine Nachricht)"].join("\n");
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.EMAIL_FROM || "Recruit24 <hallo@recruit24.ch>", to: to.split(",").map((x) => x.trim()), reply_to: d.email, subject: `Demo-Anfrage${lang === "fr" ? " (FR)" : ""}: ${d.company} (${d.name})`, text }),
    });
    if (!res.ok) console.error("[demo] Resend", res.status, (await res.text()).slice(0, 300));
    return res.ok;
  } catch (e) {
    console.error("[demo] e-mail failed", e);
    return false;
  }
}

// ───────────── Candidate-facing actions (no login; authorized by unguessable tokens) ─────────────


export async function submitApplication(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ipAddr = await ip();
    if (!rateLimit(`apply:${ipAddr}`, 10, 3600_000).ok) return fail("Zu viele Bewerbungen aus Ihrem Netzwerk. Bitte später erneut versuchen.");
    if (str(fd, "website")) return ok("Vielen Dank!"); // honeypot
    const job = await db.job.findFirst({ where: { id: str(fd, "jobId"), status: "OPEN", org: { careerPageEnabled: true } } });
    if (!job) return fail("Diese Stelle ist nicht mehr offen.");
    const t = getT(job.language);
    const d = z
      .object({
        firstName: z.string().min(1).max(80),
        lastName: z.string().min(1).max(80),
        email: z.string().email(),
        phone: z.string().max(40).optional(),
        location: z.string().max(120).optional(),
      })
      .parse({ firstName: str(fd, "firstName"), lastName: str(fd, "lastName"), email: str(fd, "email"), phone: str(fd, "phone") || undefined, location: str(fd, "location") || undefined });
    if (fd.get("consentProcessing") !== "on" || fd.get("consentAi") !== "on") return fail(t("careers.consentProcessing"));
    const file = fd.get("cv");
    if (!(file instanceof File) || file.size === 0) return fail(t("careers.cv"));
    const questions = await db.jobQuestion.findMany({ where: { jobId: job.id, type: { in: ["KNOCKOUT", "SCREENING"] } }, orderBy: { order: "asc" } });
    const answers = questions.filter((q) => q.type === "KNOCKOUT").map((q) => ({ questionId: q.id, question: q.text, answer: str(fd, `q_${q.id}`) === "yes" ? t("careers.yes") : str(fd, `q_${q.id}`) === "no" ? t("careers.no") : str(fd, `q_${q.id}`) }));
    const r = await ingestApplication({
      orgId: job.orgId,
      jobId: job.id,
      source: "CAREER_SITE",
      sourceDetail: str(fd, "ref").replace(/[^\w.\- ]/g, "").slice(0, 40) || "Karriereseite",
      candidate: d,
      cv: { buffer: Buffer.from(await file.arrayBuffer()), filename: file.name, mime: file.type || "application/octet-stream" },
      documents: await Promise.all(
        fd.getAll("documents").filter((f): f is File => f instanceof File && f.size > 0).slice(0, 6)
          .map(async (f) => ({ buffer: Buffer.from(await f.arrayBuffer()), filename: f.name, mime: f.type || "application/octet-stream" })),
      ),
      coverLetter: str(fd, "coverLetter").slice(0, 4000) || undefined,
      screeningAnswers: answers,
      consents: { processing: true, talentPool: fd.get("consentPool") === "on" },
      actor: { type: "CANDIDATE", name: `${d.firstName} ${d.lastName}` },
    });
    kickQueue();
    const cand = await db.candidate.findUniqueOrThrow({ where: { id: r.candidate.id } });
    return ok(r.duplicate ? "Sie haben sich bereits auf diese Stelle beworben – hier ist Ihr Status." : t("careers.submitted"), { redirect: `/portal/${cand.portalToken}?applied=1` });
  } catch (e) {
    if (e instanceof UploadError) return fail(e.message);
    return toActionError(e);
  }
}

export async function candidateCallNow(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    if (!rateLimit(`callnow:${await ip()}`, 6, 3600_000).ok) return fail("Zu viele Versuche. Bitte später erneut versuchen.");
    await requestCallNow(str(fd, "token"), str(fd, "phone"));
    return ok("calling");
  } catch (e) {
    if (e instanceof InterviewError) return fail(e.message);
    return toActionError(e);
  }
}

export async function candidateScheduleCall(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const when = new Date(str(fd, "when"));
    if (Number.isNaN(when.getTime())) return fail("Bitte wählen Sie Datum und Uhrzeit.");
    await scheduleCall(str(fd, "token"), str(fd, "phone"), when);
    return ok("scheduled");
  } catch (e) {
    if (e instanceof InterviewError) return fail(e.message);
    return toActionError(e);
  }
}

export async function candidateBookSlot(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    if (!rateLimit(`book:${await ip()}`, 20, 3600_000).ok) return fail("Zu viele Versuche. Bitte später erneut versuchen.");
    await bookSlot(str(fd, "token"), str(fd, "start"));
    return ok("booked");
  } catch (e) {
    if (e instanceof SchedulingError) return fail(e.message);
    return toActionError(e);
  }
}

export async function candidatePortalAction(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const cand = await db.candidate.findUnique({ where: { portalToken: str(fd, "token") } });
    if (!cand || cand.anonymizedAt) return fail("Link ungültig.");
    const op = str(fd, "op");
    const actor = { type: "CANDIDATE" as const, name: `${cand.firstName} ${cand.lastName}` };
    if (op === "withdraw") {
      const app = await db.application.findFirst({ where: { id: str(fd, "applicationId"), candidateId: cand.id } });
      if (!app) return fail("Bewerbung nicht gefunden.");
      await db.application.update({ where: { id: app.id }, data: { stage: "REJECTED", rejectedReason: "Von der Person zurückgezogen", stageHistory: { create: { orgId: cand.orgId, fromStage: app.stage, toStage: "REJECTED", actorType: "CANDIDATE", reason: "Von der Person zurückgezogen" } } } });
      await db.automationRun.updateMany({ where: { applicationId: app.id, status: { in: ["RUNNING", "WAITING"] } }, data: { status: "CANCELLED" } });
      const { notify } = await import("@/lib/services/notifications");
      await notify(cand.orgId, { type: "candidate_cancelled", title: `${cand.firstName} ${cand.lastName} withdrew their application`, link: `/app/candidates/${app.id}`, severity: "warning" });
      return ok("Ihre Bewerbung wurde zurückgezogen.");
    }
    if (op === "pool") {
      const give = str(fd, "value") === "on";
      await db.candidate.update({ where: { id: cand.id }, data: { consentTalentPoolAt: give ? new Date() : null, inTalentPool: give } });
      return ok(give ? "Vielen Dank – Sie sind jetzt im Talent-Pool." : "Sie wurden aus dem Talent-Pool entfernt.");
    }
    if (op === "delete") {
      await db.dataRequest.create({ data: { orgId: cand.orgId, candidateId: cand.id, candidateEmail: cand.email, type: "DELETION", status: "COMPLETED", note: "Self-service deletion via candidate portal", completedAt: new Date() } });
      await anonymizeCandidate(cand.orgId, cand.id, actor, "Self-service deletion request");
      return ok("Ihre Daten wurden gelöscht.", { redirect: "/portal/deleted" });
    }
    return fail("Unbekannte Aktion.");
  } catch (e) {
    return toActionError(e);
  }
}
