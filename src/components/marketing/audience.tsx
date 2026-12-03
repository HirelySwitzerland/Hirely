import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import {
  ArrowRight, Building2, CalendarCheck, Check, ClipboardCheck, FileSearch, FileText, Flag, FolderKanban, Link2, Phone, Plug,
  ScrollText, ShieldCheck, Smartphone, UserCheck, Users, type LucideIcon,
} from "lucide-react";
import { PLANS, applicationsLabel, chf } from "@/lib/billing";
import { SHOW_PRICES } from "@/lib/site";
import { cn } from "@/lib/utils";
import { StartButtons } from "./cta";
import { FaqList, faqFor } from "./faq";
import { ReferenceShowcase } from "./reference-showcase";
import { SavingsCalculator, StudyFacts } from "./savings-calculator";
import { FounderSection, SECTION, SectionHead } from "./sections";

/*
 * Website: one page per audience – HR departments and recruitment agencies – with a switch between the two that
 * looks like tabs. Every claim here is something the software does today.
 */

export type AudienceId = "hr" | "agency";

const TABS: { id: AudienceId; href: string; label: string; short: string; icon: LucideIcon }[] = [
  { id: "hr", href: "/hr-abteilung", label: "HR-Abteilungen", short: "HR-Abteilungen", icon: Building2 },
  { id: "agency", href: "/personalberatung", label: "Personalberatungen & Headhunter", short: "Personalberatungen", icon: Users },
];

/** Links to the two audience pages, shaped like tabs; the current page is highlighted. */
export function AudienceSwitch({ active, dark }: { active: AudienceId; dark?: boolean }) {
  return (
    <nav aria-label="Recruit24 für" className={cn("grid w-full grid-cols-2 rounded-xl border p-1 sm:inline-grid sm:w-auto", dark ? "border-white/15 bg-black/30 backdrop-blur" : "border-slate-200 bg-white shadow-sm")}>
      {TABS.map((t) => {
        const on = t.id === active;
        return (
          <Link key={t.id} href={t.href} aria-current={on ? "page" : undefined}
            className={cn("inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-[14px] font-medium leading-tight transition sm:px-4 sm:text-[15px]",
              on ? (dark ? "bg-white text-night shadow" : "bg-night text-white shadow") : (dark ? "text-white/75 hover:text-white" : "text-slate-600 hover:text-ink"))}>
            <t.icon className="hidden h-4 w-4 shrink-0 sm:block" />
            <span className="sm:hidden">{t.short}</span><span className="hidden sm:inline">{t.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

type Item = { icon: LucideIcon; title: string; text: string };

type Content = {
  hero: { pill: string; title: string; accent: string; text: string; facts: string[]; image: string };
  pains: { eyebrow: string; title: string; lead: string; items: { problem: string; answer: string; icon: LucideIcon }[] };
  features: { eyebrow: string; title: string; lead: string; items: Item[] };
  faq: string[];
  separation: string;
  close: { title: string; text: string };
};

const CONTENT: Record<AudienceId, Content> = {
  agency: {
    hero: {
      pill: "Für Personalberatungen & Headhunter",
      title: "Schneller zur Shortlist.",
      accent: "Mit Belegen für Ihre Kunden.",
      text: "Recruit24 übernimmt die Erstqualifikation: Unterlagen prüfen, Vorabgespräch führen, Bewilligung, frühesten Eintritt und Lohnvorstellung erfassen – rund um die Uhr. Ihre Beraterinnen und Berater pflegen die Beziehungen.",
      facts: ["Erstqualifikation rund um die Uhr", "Dossier für Ihre Kunden", "Pro Kunde ein eigener Bereich"],
      image: "/story/call.webp",
    },
    pains: {
      eyebrow: "Ihr Alltag",
      title: "Was Mandate bremst – und was Recruit24 daraus macht.",
      lead: "Die Vorarbeit frisst die Zeit, die Sie für Kunden und Kandidierende brauchen.",
      items: [
        { icon: FileSearch, problem: "Hunderte Bewerbungen pro Mandat", answer: "Recruit24 liest jede Bewerbung komplett – Lebenslauf, Zeugnisse, Diplome – und zeigt, welche Muss-Kriterien belegt sind. Sie beginnen mit den Passenden." },
        { icon: Phone, problem: "Gute Leute sind schnell weg", answer: "Passende Personen werden in Minuten zum Vorabgespräch eingeladen, auch am Abend und am Wochenende. Der Bericht liegt am nächsten Morgen bereit." },
        { icon: ClipboardCheck, problem: "Kunden wollen Belege", answer: "Das Kandidatendossier zeigt jede Anforderung mit Fundstelle, die Zeugnis-Note und den Schweiz-Check – auf Wunsch anonymisiert, als PDF für Ihren Kunden." },
      ],
    },
    features: {
      eyebrow: "Funktionen",
      title: "Alles für die Erstqualifikation.",
      lead: "Von der Bewerbung bis zum Dossier für Ihren Kunden – nachvollziehbar bis zur einzelnen Zeile.",
      items: [
        { icon: Phone, title: "Vorabgespräch durch die KI", text: "Am Telefon oder im Browser, auf Deutsch, Französisch, Italienisch oder Englisch. Mit Ihren Fragen, Nachfragen und Ausschlusskriterien." },
        { icon: FileText, title: "Kandidatendossier", text: "Zusammenfassung, Belege, Verfügbarkeit und Lohn auf einer Seite – mit einem Klick erstellt, auf Wunsch anonymisiert." },
        { icon: ScrollText, title: "Arbeitszeugnis mit Note", text: "Eine Note nach Schweizer Skala für Leistung, Verhalten und Schluss – mit dem Satz, auf dem sie beruht." },
        { icon: Flag, title: "Schweiz-Check", text: "Bewilligung, ausländische Abschlüsse im Vergleich zum Schweizer System und der früheste Eintritt nach Kündigungsfrist." },
        { icon: UserCheck, title: "Talent-Pool", text: "Frühere Bewerbende in normaler Sprache finden – nur wer eingewilligt hat – und mit einem Klick einem neuen Mandat zuordnen." },
        { icon: FolderKanban, title: "Pro Kunde ein eigener Bereich", text: "Getrennte Daten, eigene Stellen und Interviewfragen pro Mandat. Ein Login, schneller Wechsel." },
      ],
    },
    faq: ["Wir sind Personalvermittler", "Was erledigt Recruit24", "Deutet Recruit24 die Zeugnissprache", "Prüft Recruit24 Bewilligung", "Wissen Bewerbende", "In welchen Sprachen", "Wie steht es um den Datenschutz"],
    separation: "Die Daten jedes Kunden liegen in einem eigenen, strikt getrennten Bereich",
    close: { title: "Mehr Mandate mit demselben Team.", text: "Recruit24 erledigt die Vorarbeit. Ihr Team, was nur Menschen können: Vertrauen aufbauen und überzeugen." },
  },
  hr: {
    hero: {
      pill: "Für HR-Abteilungen",
      title: "Weniger Routine.",
      accent: "Schneller besetzt.",
      text: "Recruit24 prüft jede Bewerbung, führt das Vorabgespräch und bucht den Termin – rund um die Uhr. Ihr Team entscheidet, im Büro oder unterwegs auf dem Handy.",
      facts: ["Arbeitet mit Ihrem ATS", "Rollen für HR, Linie und Geschäftsleitung", "revDSG & DSGVO"],
      image: "/story/morning.webp",
    },
    pains: {
      eyebrow: "Ihr Alltag",
      title: "Wo Zeit verloren geht – und was Recruit24 daraus macht.",
      lead: "Die Arbeit zwischen Bewerbung und Gespräch ist wichtig, aber zum grossen Teil Routine.",
      items: [
        { icon: FileSearch, problem: "Stunden für das Sichten", answer: "Recruit24 liest jede Bewerbung komplett und zeigt pro Anforderung, ob und wo sie belegt ist. Ein Klick öffnet die markierte Stelle im Dokument." },
        { icon: Phone, problem: "Telefon-Ping-Pong", answer: "Das Vorabgespräch läuft automatisch. Bewerbende wählen selbst: Anruf sofort, Anruf zur Wunschzeit oder Gespräch im Browser." },
        { icon: CalendarCheck, problem: "Gute Leute springen ab", answer: "Bewerbende hören in Minuten von Ihnen, und der Termin bucht sich selbst aus Ihrem Kalender – mit Bestätigung und Erinnerung." },
      ],
    },
    features: {
      eyebrow: "Funktionen",
      title: "Alles zwischen Bewerbung und Gespräch.",
      lead: "Ohne Systemwechsel: Recruit24 ergänzt, was Sie heute schon nutzen.",
      items: [
        { icon: Plug, title: "Arbeitet mit Ihrem ATS", text: "Zum Beispiel Personio, Abacus oder SuccessFactors. Ohne System nutzen Sie die mitgelieferte Karriereseite." },
        { icon: Users, title: "Linie und Geschäftsleitung dabei", text: "Rollen und Rechte für HR, Linienvorgesetzte und Geschäftsleitung – jede Person sieht, was sie braucht." },
        { icon: Flag, title: "Schweiz-Check", text: "Bewilligung, ausländische Abschlüsse im Vergleich zum Schweizer System und der früheste Eintritt nach Kündigungsfrist." },
        { icon: ScrollText, title: "Arbeitszeugnis mit Note", text: "Eine Note nach Schweizer Skala für Leistung, Verhalten und Schluss – mit dem Satz, auf dem sie beruht." },
        { icon: Link2, title: "Jeder Kanal messbar", text: "Karriereseite, LinkedIn, Indeed, jobs.ch oder jobup.ch: Jeder Kanal hat einen eigenen Link, so sehen Sie, welcher sich lohnt." },
        { icon: Smartphone, title: "Entscheiden auf dem Handy", text: "Bericht, Fundstellen und Aufnahme unterwegs ansehen, einladen oder absagen mit einem Tipp – ohne App." },
      ],
    },
    faq: ["Was erledigt Recruit24", "Brauchen wir ein neues Bewerbermanagement", "Woher kommen die Bewerbungen", "Wissen Bewerbende", "Prüft Recruit24 Bewilligung", "Wie schnell sind wir startklar", "Wie steht es um den Datenschutz"],
    separation: "Ihre Daten sind strikt von anderen Firmen getrennt, mit Rollenrechten und Zwei-Faktor-Anmeldung",
    close: { title: "Stellen schneller besetzen.", text: "Recruit24 arbeitet rund um die Uhr. Sie entscheiden – im Büro oder unterwegs auf dem Handy." },
  },
};

const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

export function AudiencePage({ id }: { id: AudienceId }) {
  const c = CONTENT[id];
  const starter = PLANS.find((p) => p.monthlyCents);
  return (
    <main className="marketing-root">
      {/* Start */}
      <section className="relative isolate overflow-hidden bg-night">
        <div className="kenburns absolute inset-0 -z-10"><Image src={c.hero.image} alt="" fill priority quality={85} sizes="100vw" className="object-cover" /></div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(14,17,26,0.95)_0%,rgba(14,17,26,0.82)_45%,rgba(14,17,26,0.35)_80%,rgba(14,17,26,0.2)_100%)] max-lg:bg-[linear-gradient(0deg,rgba(14,17,26,0.97)_0%,rgba(14,17,26,0.85)_60%,rgba(14,17,26,0.45)_100%)]" />
        <div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-10 sm:px-8 sm:pb-28 sm:pt-12">
          <AudienceSwitch active={id} dark />
          <div className="mt-14 max-w-2xl sm:mt-20">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/25 px-3.5 py-1.5 text-[13px] font-medium text-white/85 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F97A3A]" />{c.hero.pill}
            </p>
            <h1 className="mt-7 text-[40px] font-semibold leading-[1.04] tracking-[-0.035em] text-white [text-wrap:balance] sm:text-[60px] xl:text-[68px]">
              {c.hero.title}<br /><span className="text-[#FDB48C]">{c.hero.accent}</span>
            </h1>
            <p className="mt-6 text-[18px] leading-relaxed text-white/80 sm:text-[20px]">{c.hero.text}</p>
            <StartButtons className="mt-9 !items-stretch sm:!items-start sm:!justify-start" />
            <ul className="mt-8 flex flex-col gap-2.5 text-[14px] text-white/75 sm:flex-row sm:flex-wrap sm:gap-x-5">
              {c.hero.facts.map((f) => <li key={f} className="flex items-center gap-2"><Check className="h-4 w-4 shrink-0 text-[#FDB48C]" />{f}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* Problem → answer */}
      <section className="bg-white">
        <div className={SECTION}>
          <SectionHead eyebrow={c.pains.eyebrow} title={c.pains.title} lead={c.pains.lead} />
          <div className="sd-stagger mt-16 grid gap-5 md:grid-cols-3">
            {c.pains.items.map(({ icon: Icon, problem, answer }, k) => (
              <div key={problem} style={stagger(k)} className="flex flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_30px_60px_-45px_rgba(20,24,36,0.35)]">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700"><Icon className="h-6 w-6" /></span>
                <p className="mt-7 text-[13px] font-semibold uppercase tracking-[0.14em] text-slate-400">Heute</p>
                <h3 className="mt-1.5 text-[22px] font-semibold tracking-[-0.01em] text-ink">{problem}</h3>
                <p className="mt-6 border-t border-slate-100 pt-5 text-[13px] font-semibold uppercase tracking-[0.14em] text-brand-700">Mit Recruit24</p>
                <p className="mt-1.5 text-[16px] leading-relaxed text-slate-600">{answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative overflow-hidden bg-night">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(249,122,58,0.14),transparent)]" />
        <div className={cn(SECTION, "relative")}>
          <SectionHead dark eyebrow={c.features.eyebrow} title={c.features.title} lead={c.features.lead} />
          <div className="sd-stagger mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.features.items.map(({ icon: Icon, title, text }, k) => (
              <div key={title} style={stagger(k % 3)} className="rounded-3xl border border-white/10 bg-[linear-gradient(180deg,#22283A_0%,#181C29_100%)] p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/[0.07] text-[#FDB48C]"><Icon className="h-5 w-5" /></span>
                <p className="mt-6 text-[19px] font-semibold text-white">{title}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-white/60">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What sets it apart for this audience */}
      {id === "agency" ? (
        <section id="zeugnisse" className="scroll-mt-16 bg-[#F8F9FB]">
          <div className={SECTION}><ReferenceShowcase /></div>
        </section>
      ) : (
        <section id="rechner" className="scroll-mt-16 bg-[#F8F9FB]">
          <div className={SECTION}>
            <SectionHead eyebrow="Ersparnis" title="Was Recruit24 Ihnen bringt." lead="Zuerst, was Studien zeigen. Dann rechnen Sie selbst – vorsichtig, und jede Annahme können Sie aufklappen." />
            <div className="sd-rise mt-16"><StudyFacts /></div>
            <p className="sd-rise mx-auto mt-6 max-w-3xl text-center text-[14px] leading-relaxed text-slate-500">Die Studien zeigen, warum Tempo zählt. Die Ersparnis in Franken rechnet nicht mit Studienwerten, sondern mit Minuten pro Arbeitsschritt – Sie sehen und ändern sie im Rechner.</p>
            <div className="sd-tilt mt-16"><SavingsCalculator /></div>
          </div>
        </section>
      )}

      {/* Trust: data protection and prices in short */}
      <section className="border-t border-slate-200 bg-white">
        <div className={cn(SECTION, "grid gap-5 lg:grid-cols-2")}>
          <div className="sd-rise flex flex-col rounded-3xl border border-slate-200 p-8 sm:p-10">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700"><ShieldCheck className="h-6 w-6" /></span>
            <p className="mt-7 text-[24px] font-semibold tracking-[-0.01em] text-ink">Datenschutz nach Schweizer Recht</p>
            <ul className="mt-5 flex-1 space-y-3 text-[16px] text-slate-600">
              {["Auf revDSG und DSGVO ausgelegt: Einwilligungen, Aufbewahrungsfristen, Export und Löschung", "Die KI sagt nie selbst ab und gibt sich nie als Mensch aus", c.separation].map((x) => (
                <li key={x} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-brand-600" />{x}</li>
              ))}
            </ul>
            <a href="/#vertrauen" className="mt-7 inline-flex items-center gap-1.5 text-[15px] font-medium text-brand-700 hover:text-brand-800">Mehr zu Vertrauen & Datenschutz <ArrowRight className="h-4 w-4" /></a>
          </div>
          <div className="sd-rise flex flex-col rounded-3xl bg-night p-8 text-white sm:p-10">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#FDB48C]"><CalendarCheck className="h-6 w-6" /></span>
            {SHOW_PRICES && starter?.monthlyCents ? (
              <>
                <p className="mt-7 text-[24px] font-semibold tracking-[-0.01em]">Ab {chf(starter.monthlyCents, { decimals: false })} pro Monat</p>
                <p className="mt-3 flex-1 text-[16px] leading-relaxed text-white/70">Paket {starter.name}: {applicationsLabel(starter)}. Preise in CHF, exkl. MwSt. Bei jährlicher Zahlung sparen Sie rund 17 %.</p>
                <a href="/#preise" className="mt-7 inline-flex items-center gap-1.5 text-[15px] font-medium text-[#FDB48C] hover:text-white">Alle Preise ansehen <ArrowRight className="h-4 w-4" /></a>
              </>
            ) : (
              <>
                <p className="mt-7 text-[24px] font-semibold tracking-[-0.01em]">Sehen Sie es an Ihrer eigenen Stelle</p>
                <p className="mt-3 flex-1 text-[16px] leading-relaxed text-white/70">30 Minuten, unverbindlich. Wir zeigen den ganzen Ablauf – von der Bewerbung bis zum gebuchten Gespräch.</p>
                <Link href="/demo" className="mt-7 inline-flex items-center gap-1.5 text-[15px] font-medium text-[#FDB48C] hover:text-white">Demo vereinbaren <ArrowRight className="h-4 w-4" /></Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Who is behind it */}
      <section className="border-t border-slate-200 bg-[#F8F9FB]">
        <div className={SECTION}><FounderSection /></div>
      </section>

      {/* Questions */}
      <section className="bg-white">
        <div className={cn(SECTION, "grid gap-12 lg:grid-cols-12")}>
          <div className="lg:col-span-4">
            <SectionHead left eyebrow="Häufige Fragen" title="Gut zu wissen." lead={<>Noch etwas offen? <Link href="/demo" className="font-medium text-brand-700 underline-offset-4 hover:underline">Sprechen Sie mit uns.</Link></>} />
          </div>
          <FaqList items={faqFor(c.faq)} className="lg:col-span-8" />
        </div>
      </section>

      {/* Close */}
      <section className="relative isolate overflow-hidden bg-night">
        <div aria-hidden className="sd-zoom absolute inset-0 -z-10"><Image src="/story/handshake.webp" alt="" fill sizes="100vw" className="object-cover opacity-45" /></div>
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(20,24,36,0.55),rgba(20,24,36,0.92)_75%)]" />
        <div className="sd-rise relative mx-auto max-w-4xl px-5 py-32 text-center sm:px-8 sm:py-40">
          <h2 className="text-[38px] font-semibold leading-[1.05] tracking-[-0.035em] text-white [text-wrap:balance] sm:text-[60px]">{c.close.title}</h2>
          <p className="mx-auto mt-6 max-w-xl text-[18px] leading-relaxed text-white/75 sm:text-[20px]">{c.close.text}</p>
          <StartButtons className="mt-10" />
          <div className="mt-12 flex justify-center"><AudienceSwitch active={id} dark /></div>
        </div>
      </section>
    </main>
  );
}
