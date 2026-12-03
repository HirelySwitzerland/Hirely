import Link from "next/link";
import { CalendarCheck, CheckCircle2 } from "lucide-react";
import { ActionForm, SubmitButton } from "@/components/forms";
import { Field, Input, Select, Textarea } from "@/components/ui";
import { requestDemo } from "@/app/actions/public";

export const metadata = {
  title: "Demander une démo",
  description: "30 minutes, sans engagement : nous vous montrons Recruit24 sur l’un de vos postes réels – de la candidature au rendez-vous réservé.",
  alternates: { canonical: "/fr/demo", languages: { "de-CH": "/demo", "fr-CH": "/fr/demo" } },
};

const POINTS = [
  "Analyse complète de la candidature – avec la source exacte de chaque affirmation",
  "Entretien préliminaire par IA au téléphone et dans le navigateur, en français, allemand, italien ou anglais",
  "Contrôle suisse : permis de travail, diplômes étrangers et entrée en fonction au plus tôt",
  "Certificats de travail notés selon l’échelle suisse",
  "Connexion à votre ATS (Personio, Abacus, SuccessFactors, …)",
  "Visite guidée de la protection des données pour votre conseiller",
  "Pour les services RH, les agences de placement et les chasseurs de têtes",
];

export default function DemoPageFr() {
  return (
    <main className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2">
      <div>
        <p className="text-sm font-semibold text-brand-600">Demander une démo</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-ink">Découvrez Recruit24 avec vos propres postes.</h1>
        <p className="mt-4 text-slate-600">En 30 minutes, nous vous montrons tout le processus sur l’un de vos postes réels – de la candidature au rendez-vous réservé, en passant par l’entretien préliminaire.</p>
        <ul className="mt-8 space-y-3 text-sm text-slate-700">
          {POINTS.map((x) => <li key={x} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />{x}</li>)}
        </ul>
        <p className="mt-8 rounded-xl bg-slate-50 p-4 text-[13px] leading-relaxed text-slate-600">Bon à savoir : tout ce que voient les candidats est disponible en français. L’interface pour votre équipe est pour l’instant en allemand.</p>
      </div>
      <div className="card p-6 sm:p-8">
        <div className="mb-5 flex items-center gap-2 font-semibold text-ink"><CalendarCheck className="h-5 w-5 text-brand-600" />Demande de démo</div>
        <ActionForm action={requestDemo} resetOnSuccess className="space-y-4">
          <input type="hidden" name="lang" value="fr" />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Nom"><Input name="name" required autoComplete="name" /></Field>
            <Field label="E-mail professionnel"><Input name="email" type="email" required autoComplete="email" /></Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Entreprise"><Input name="company" required autoComplete="organization" /></Field>
            <Field label="Collaborateurs">
              <Select name="employees" defaultValue="51–200">
                {["1–50", "51–200", "201–500", "501–1000", "1000+"].map((x) => <option key={x}>{x}</option>)}
              </Select>
            </Field>
          </div>
          <Field label="Téléphone (facultatif)"><Input name="phone" type="tel" autoComplete="tel" /></Field>
          <Field label="Que souhaitez-vous voir ?"><Textarea name="message" placeholder="p. ex. Nous engageons environ 40 personnes par an dans la production et utilisons Abacus." /></Field>
          <SubmitButton className="w-full" size="lg">Demander une démo</SubmitButton>
          <p className="text-center text-xs text-slate-500">Nous utilisons vos données uniquement pour cette demande. Plus d’informations dans la <Link href="/datenschutz" className="link">déclaration de protection des données</Link> (en allemand).</p>
        </ActionForm>
      </div>
    </main>
  );
}
