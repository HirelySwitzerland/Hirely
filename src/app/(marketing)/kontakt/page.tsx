import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, MessageSquare } from "lucide-react";
import { ActionForm, SubmitButton } from "@/components/forms";
import { Field, Input, Select, Textarea } from "@/components/ui";
import { sendContact } from "@/app/actions/public";
import { COMPANY } from "@/lib/site";

export const metadata = {
  title: "Kontakt",
  description: "Fragen zu Recruit24, zu Preisen oder zum Datenschutz? Schreiben Sie uns – wir antworten innert eines Arbeitstags.",
  alternates: { canonical: "/kontakt" },
};

const TOPICS = ["Allgemeine Frage", "Preise und Pakete", "Datenschutz oder Auskunft über meine Daten", "Zusammenarbeit oder Partnerschaft", "Etwas anderes"];

export default function ContactPage() {
  return (
    <main className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2">
      <div>
        <p className="text-sm font-semibold text-brand-600">Kontakt</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-ink">Schreiben Sie uns.</h1>
        <p className="mt-4 text-slate-600">Eine Frage zu Recruit24, zu den Preisen oder zum Datenschutz? Ihre Nachricht kommt direkt bei uns an. Wir antworten innert eines Arbeitstags – persönlich.</p>
        <div className="mt-8 flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4">
          <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
            <Image src="/team/kevin-duranovic.webp" alt="Kevin Duranovic" fill sizes="64px" className="object-cover" />
          </span>
          <span className="text-sm leading-relaxed text-slate-600">
            <span className="block font-semibold text-ink">Kevin Duranovic</span>
            Gründer von Recruit24 – liest und beantwortet Ihre Nachricht selbst.
          </span>
        </div>
        <p className="mt-6 flex items-start gap-2 text-sm text-slate-500">
          <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
          <span>{COMPANY.name} · {COMPANY.city} SG · <Link href="/impressum" className="link">Impressum</Link></span>
        </p>
        <div className="mt-8 rounded-2xl bg-slate-50 p-5 text-sm text-slate-600">
          <p className="font-semibold text-ink">Lieber gleich sehen, wie es funktioniert?</p>
          <p className="mt-1">In 30 Minuten zeigen wir Recruit24 an einer Ihrer echten Stellen.</p>
          <Link href="/demo" className="mt-3 inline-flex items-center gap-1.5 font-medium text-brand-700 hover:text-brand-800">Demo vereinbaren <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
      <div className="card p-6 sm:p-8">
        <div className="mb-5 flex items-center gap-2 font-semibold text-ink"><MessageSquare className="h-5 w-5 text-brand-600" />Nachricht senden</div>
        <ActionForm action={sendContact} resetOnSuccess className="space-y-4">
          {/* hidden from people; bots that fill in every field are ignored */}
          <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label>Website <input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name"><Input name="name" required autoComplete="name" /></Field>
            <Field label="E-Mail"><Input name="email" type="email" required autoComplete="email" /></Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Firma (optional)"><Input name="company" autoComplete="organization" /></Field>
            <Field label="Telefon (optional)"><Input name="phone" type="tel" autoComplete="tel" /></Field>
          </div>
          <Field label="Worum geht es?">
            <Select name="topic" defaultValue={TOPICS[0]}>
              {TOPICS.map((x) => <option key={x}>{x}</option>)}
            </Select>
          </Field>
          <Field label="Ihre Nachricht"><Textarea name="message" required minLength={10} rows={6} placeholder="Wie können wir helfen?" /></Field>
          <SubmitButton className="w-full" size="lg" pendingText="Wird gesendet …">Nachricht senden</SubmitButton>
          <p className="text-center text-xs text-slate-500">Wir verwenden Ihre Angaben nur, um Ihre Nachricht zu beantworten. Mehr in der <Link href="/datenschutz" className="link">Datenschutzerklärung</Link>.</p>
        </ActionForm>
      </div>
    </main>
  );
}
