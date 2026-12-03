import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import {
  ArrowRight, Building2, CalendarCheck, Check, ChevronDown, CircleSlash, Clock3, EyeOff, FileSearch, FileText, Flag, GraduationCap, HeartHandshake,
  Languages, Phone, Plug, ScrollText, Smartphone, UserCheck, UserRound, Users, type LucideIcon,
} from "lucide-react";
import { OVERAGE_CENTS, PHONE_MINUTES_PER_APPLICATION, PLANS, applicationsPerMonth, chf, extraApplicationCents, type PlanId } from "@/lib/billing";
import { COMPANY, SHOW_PRICES, SITE_ONLY } from "@/lib/site";
import { StartButtons } from "@/components/marketing/cta";
import { SECTION, SectionHead } from "@/components/marketing/sections";
import { cn } from "@/lib/utils";

/*
 * The French website for the Romandie, on one page. The texts say what the software does today: everything candidates
 * see is in French, the app for the hiring team is in German, and French references get a grade with low confidence.
 * Please have a native speaker proofread before larger campaigns.
 */

export const metadata = {
  title: { absolute: "Recruit24 – Le recrutement 24 heures sur 24, automatisé" },
  description: "Recruit24 analyse chaque candidature, mène l’entretien préliminaire et fixe le rendez-vous – 24 heures sur 24. Avec contrôle des permis de travail, des diplômes étrangers et de l’entrée en fonction. Pour les services RH, les agences de placement et les chasseurs de têtes en Suisse.",
  alternates: { canonical: "/fr", languages: { "de-CH": "/", "fr-CH": "/fr" } },
  openGraph: {
    type: "website", locale: "fr_CH", siteName: "Recruit24", url: "/fr",
    title: "Recruit24 – Le recrutement 24 heures sur 24, automatisé",
    description: "Recruit24 analyse chaque candidature, mène l’entretien préliminaire et fixe le rendez-vous – 24 heures sur 24.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Recruit24" }],
  },
};

const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

const PROMISES: { icon: LucideIcon; title: string; text: string; fact: string }[] = [
  { icon: Clock3, title: "24 heures sur 24", text: "Chaque candidature est analysée immédiatement. L’entretien préliminaire a lieu aussi le soir et le week-end – quand les candidats ont le temps.", fact: "Première réponse en quelques minutes" },
  { icon: HeartHandshake, title: "Plus de temps pour l’essentiel", text: "Trier, téléphoner, chercher des dates : Recruit24 s’en charge. Votre équipe mène les entretiens qui comptent – et décide.", fact: "Chaque décision reste humaine" },
  { icon: Smartphone, title: "Accessible partout", text: "Rapport et enregistrement consultables en déplacement. Inviter un candidat se fait d’un geste – sans installer d’application.", fact: "Ordinateur, tablette et téléphone" },
];

const STEPS: { label: string; title: string; text: string; points: string[] }[] = [
  {
    label: "Candidature", title: "Postuler en deux minutes.",
    text: "Les candidatures arrivent par votre page carrière ou votre ATS. Recruit24 lit chaque CV et le compare aux exigences du poste.",
    points: ["Sans compte ni application – aussi sur le téléphone", "Questions courtes oui/non, p. ex. sur le permis de conduire", "Des faits et des preuves plutôt qu’une impression"],
  },
  {
    label: "Entretien IA", title: "L’entretien préliminaire, c’est Recruit24.",
    text: "Les personnes qui correspondent sont invitées en quelques minutes et choisissent : appel immédiat, appel à l’heure souhaitée ou entretien dans le navigateur – même le dimanche soir.",
    points: ["Se présente toujours comme une IA", "Vos questions, vos relances, vos critères d’exclusion", "Environ 10 minutes, 24 heures sur 24"],
  },
  {
    label: "Votre décision", title: "Vous voyez tout de suite qui correspond.",
    text: "Résumé, preuves pour chaque exigence, disponibilité, délai de congé et prétentions salariales – sur une seule page. L’étape suivante tient en un clic.",
    points: ["Inviter, garder en réserve ou refuser", "Chaque évaluation peut être corrigée", "Aucun refus ne part automatiquement"],
  },
  {
    label: "Rendez-vous", title: "Le rendez-vous se réserve tout seul.",
    text: "La personne choisit un créneau libre dans votre agenda. Invitation, confirmation et rappel sont créés automatiquement.",
    points: ["Google Agenda et Microsoft 365", "Rappel avant l’entretien", "Fini les allers-retours par e-mail"],
  },
];

const AUDIENCES: { icon: LucideIcon; tab: string; title: string; lead: string; points: [string, string][] }[] = [
  {
    icon: Building2, tab: "Services RH", title: "Pourvoir les postes plus vite.",
    lead: "Pour les entreprises qui recrutent elles-mêmes : Recruit24 prépare le travail 24 heures sur 24 – votre équipe décide, même en déplacement.",
    points: [
      ["Chaque candidature lue en entier", "CV, lettre de motivation, certificats et diplômes – même avec 300 candidatures pour un poste."],
      ["Chaque affirmation avec sa source", "Un clic affiche le passage surligné dans le document. Pas de boîte noire, pas de score secret."],
      ["Fini le ping-pong téléphonique", "L’entretien préliminaire se déroule automatiquement – aussi le soir et le week-end."],
      ["Compatible avec votre ATS", "Par exemple Personio, Abacus ou SuccessFactors. Sans système, vous utilisez la page carrière incluse."],
    ],
  },
  {
    icon: Users, tab: "Agences de placement et chasseurs de têtes", title: "Plus de mandats avec la même équipe.",
    lead: "Pour les agences de placement, le travail temporaire et les chasseurs de têtes : Recruit24 assure la première qualification – vos conseillers entretiennent les relations.",
    points: [
      ["Première qualification automatique", "Vérifier les documents, mener l’entretien préliminaire, relever permis, entrée en fonction et prétentions salariales."],
      ["Des preuves, pas des promesses", "Chaque affirmation renvoie au CV, au certificat ou à l’entretien – un atout face à votre client."],
      ["Dossier candidat pour vos clients", "Résumé, preuves, disponibilité et salaire sur une page – en PDF, anonymisé sur demande."],
      ["Un espace séparé par client", "Données, postes et questions d’entretien séparés pour chaque mandat. Un seul login, changement rapide."],
    ],
  },
];

const SWISS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Flag, title: "Permis de travail", text: "Recruit24 relève le permis indiqué – C, B, G, L et autres – dans le CV, le formulaire ou l’entretien, et signale ce que vous devez régler en tant qu’employeur. Une adresse à l’étranger est signalée ; la nationalité n’est jamais déduite du nom." },
  { icon: GraduationCap, title: "Diplômes étrangers", text: "Chaque diplôme est situé sur l’échelle suisse – CFC, ES, HES, université. Un diplôme étranger apparaît comme « comparable à », avec un renvoi au SEFRI et à swissuniversities pour la reconnaissance." },
  { icon: CalendarCheck, title: "Entrée en fonction au plus tôt", text: "Calculée à partir du délai de congé, pour la fin d’un mois (art. 335c CO). Si la personne indique une date plus proche, Recruit24 le signale." },
  { icon: ScrollText, title: "Certificats de travail notés", text: "Une note selon l’échelle suisse de 1 à 6 pour la performance, le comportement et la formule finale – avec la phrase sur laquelle elle repose. Les certificats en allemand sont évalués avec une grande fiabilité ; pour ceux en français, la note est indicative." },
];

const FEATURES: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: FileSearch, title: "Analyse complète avec sources", text: "CV, lettre de motivation, certificats et diplômes : chaque affirmation renvoie à l’endroit exact dans le document." },
  { icon: Phone, title: "Entretien préliminaire par IA", text: "Au téléphone ou dans le navigateur, en français, allemand, italien ou anglais. Si une réponse est trop courte, l’IA relance poliment." },
  { icon: CalendarCheck, title: "Rendez-vous automatiques", text: "Depuis votre agenda Google ou Microsoft 365, avec confirmation et rappel." },
  { icon: FileText, title: "Dossier candidat", text: "Résumé, preuves, disponibilité et salaire sur une page – en PDF, anonymisé sur demande." },
  { icon: UserCheck, title: "Vivier de talents", text: "Retrouver d’anciens candidats en langage courant – uniquement ceux qui ont donné leur accord – et les associer à un nouveau poste en un clic." },
  { icon: Plug, title: "Compatible avec votre ATS", text: "Par exemple Personio, Abacus ou SuccessFactors. Chaque canal a son propre lien : vous voyez d’où viennent les bonnes candidatures." },
];

const IN_FRENCH = ["Page carrière et offres d’emploi", "Formulaire de candidature", "Entretien préliminaire au téléphone et dans le navigateur", "Choix du rendez-vous", "E-mails et SMS aux candidats", "Portail candidat : statut, export et suppression des données"];

const NEVER: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: CircleSlash, title: "Ne refuse jamais de lui-même", text: "Les refus et les engagements sont techniquement réservés aux personnes." },
  { icon: EyeOff, title: "N’évalue jamais l’apparence ni la voix", text: "Aucune caractéristique protégée, aucune analyse du visage ou de la voix." },
  { icon: UserRound, title: "Ne se fait jamais passer pour un humain", text: "Les candidats savent toujours qu’ils parlent avec une IA." },
  { icon: ScrollText, title: "Ne travaille jamais en cachette", text: "Chaque étape est journalisée – export et suppression sur demande." },
];

const PLAN_FR: Record<PlanId, { tagline: string; features: string[] }> = {
  STARTER: {
    tagline: "Pour les petites entreprises qui recrutent de temps en temps.",
    features: ["Analyse de toute la candidature avec sources", "Certificats de travail notés (échelle suisse)", "Contrôle suisse : permis, diplômes, entrée en fonction", "Entretien préliminaire par IA au téléphone et dans le navigateur", "Dossier candidat en PDF, aussi anonymisé", "Page carrière", "Automatisation des e-mails et SMS", "Aussi sur le téléphone"],
  },
  GROWTH: {
    tagline: "Pour les entreprises en croissance qui recrutent régulièrement.",
    features: ["Tout ce que contient Starter", "Entretiens vidéo par IA", "Modules d’entretien et d’automatisation", "Connexion à l’ATS", "Prise de rendez-vous avec agenda", "Statistiques"],
  },
  BUSINESS: {
    tagline: "Pour les entreprises qui recrutent beaucoup.",
    features: ["Tout ce que contient Growth", "Plusieurs ATS et agendas", "Rôles personnalisés", "Export du journal", "Support prioritaire"],
  },
  ENTERPRISE: {
    tagline: "Processus, intégrations et SLA sur mesure.",
    features: ["Tout ce que contient Business", "Configuration IA sur mesure", "Intégrations sur mesure", "Mise en place personnalisée", "Single sign-on et SLA selon accord"],
  },
};

const OVERAGE_FR: Record<string, [string, string]> = {
  VOICE_MINUTES: ["Minutes de téléphone IA", "min"],
  VIDEO_INTERVIEWS: ["Entretiens vidéo", "entretien"],
  SMS: ["SMS", "SMS"],
  CV_ANALYSES: ["Analyses IA (CV)", "analyse"],
  EXTRA_POSITIONS: ["Postes supplémentaires", "poste / mois"],
};

const FAQ_FR: [string, string][] = [
  ["Que fait Recruit24 – et que reste-t-il chez nous ?", "Recruit24 analyse les candidatures, mène l’entretien préliminaire, résume et fixe les rendez-vous – 24 heures sur 24. Chez vous reste ce qui compte : décider qui vous rencontrez et mener vous-même les entretiens. Les engagements et les refus sont toujours décidés par un humain – c’est intégré techniquement."],
  ["Recruit24 est-il disponible en français ?", "Oui pour tout ce que voient les candidats : offres, formulaire de candidature, entretien préliminaire, choix du rendez-vous, e-mails et portail candidat. La langue se règle pour chaque poste. L’interface pour votre équipe est pour l’instant en allemand."],
  ["Les candidats savent-ils qu’ils parlent avec une IA ?", "Oui, toujours. L’IA se présente comme une IA dès le début, explique qu’un humain décide à la fin et demande l’accord pour l’enregistrement."],
  ["Recruit24 vérifie-t-il les permis et les diplômes étrangers ?", "Oui, avec le contrôle suisse. Il indique pour chaque candidature le permis déclaré – C, B, G, L et autres – et ce que vous devez régler en tant qu’employeur. Il situe les diplômes étrangers sur l’échelle suisse et calcule l’entrée en fonction au plus tôt à partir du délai de congé. Recruit24 se fonde uniquement sur les indications de la personne ; il ne déduit jamais l’origine du nom."],
  ["Recruit24 interprète-t-il les certificats de travail ?", "Oui, à titre d’estimation. Recruit24 connaît les formulations graduées habituelles et attribue une note selon l’échelle suisse pour la performance, le comportement et la formule finale – avec chaque phrase sur laquelle elle repose. Il indique aussi la fiabilité de la note : élevée pour les certificats en allemand, plus faible pour ceux en français. La décision vous appartient."],
  ["Qu’en est-il de la protection des données ?", "Recruit24 est conçu pour la loi suisse sur la protection des données (nLPD) et le RGPD : consentements, délais de conservation, export et suppression sur demande, journal complet. Les données sont chiffrées lors du stockage et de la transmission. Le lieu de stockage et le traitement des données sont réglés avec vous dans le contrat."],
  ["Faut-il un nouveau système de gestion des candidatures ?", "Non. Recruit24 fonctionne avec votre système existant, par exemple Personio, Abacus ou SuccessFactors. Sans système, vous utilisez la page carrière incluse."],
  ["D’où viennent les candidatures ?", "De partout où votre poste est publié : page carrière, Google pour l’emploi, LinkedIn, Indeed, jobs.ch, jobup.ch ou votre système actuel. Chaque canal a son propre lien de candidature – vous voyez ainsi lequel est rentable."],
  ["En combien de temps sommes-nous opérationnels ?", "Le premier poste est configuré en une dizaine de minutes : vous saisissez quelques mots-clés, Recruit24 propose l’annonce, les exigences et les questions d’entretien, vous adaptez et publiez."],
];

export default function FrenchHome() {
  return (
    <main className="marketing-root">
      {/* Start */}
      <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-night">
        <div className="kenburns absolute inset-0 -z-10"><Image src="/story/intro.webp" alt="Une vieille ville suisse dans la brume du matin, vue d’en haut" fill priority quality={85} sizes="100vw" className="object-cover" /></div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(14,17,26,0.95)_0%,rgba(14,17,26,0.82)_42%,rgba(14,17,26,0.3)_75%,rgba(14,17,26,0.15)_100%)] max-lg:bg-[linear-gradient(0deg,rgba(14,17,26,0.97)_0%,rgba(14,17,26,0.82)_55%,rgba(14,17,26,0.35)_100%)]" />
        <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/25 px-3.5 py-1.5 text-[13px] font-medium text-white/85 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F97A3A]" />Recrutement par IA, conçu en Suisse
            </p>
            <h1 className="mt-7 text-[40px] font-semibold leading-[1.04] tracking-[-0.035em] text-white [text-wrap:balance] sm:text-[62px] xl:text-[72px]">
              Recruter 24 heures sur 24.<br /><span className="text-[#FDB48C]">Automatiquement.</span>
            </h1>
            <p className="mt-6 text-[18px] leading-relaxed text-white/80 sm:text-[20px]">Recruit24 analyse chaque candidature, mène l’entretien préliminaire et fixe le rendez-vous – de jour comme de nuit. Votre équipe gagne du temps pour l’essentiel : rencontrer les bonnes personnes.</p>
            <p className="mt-4 flex items-center gap-2.5 text-[16px] text-white"><Smartphone className="h-[18px] w-[18px] shrink-0 text-[#FDB48C]" />Décidez au bureau ou en déplacement, sur votre téléphone.</p>
            <StartButtons locale="fr" className="mt-9 !items-stretch sm:!items-start sm:!justify-start" />
            <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-2.5 text-[14px] text-white/75 sm:flex sm:flex-wrap sm:gap-x-5">
              {["Actif 24h/24, 7j/7", "Réponse en quelques minutes", "nLPD & RGPD", "FR · DE · IT · EN"].map((f) => <li key={f} className="flex items-center gap-2"><Check className="h-4 w-4 shrink-0 text-[#FDB48C]" />{f}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* Three promises */}
      <section id="avantages" className="scroll-mt-16 bg-white">
        <div className={SECTION}>
          <SectionHead eyebrow="Pourquoi Recruit24" title="Moins de routine. Plus de temps pour ce qui compte." lead="Recruit24 se charge du travail entre la candidature et l’entretien – automatiquement, 24 heures sur 24 et accessible partout." />
          <div className="sd-stagger mt-16 grid gap-5 md:grid-cols-3">
            {PROMISES.map(({ icon: Icon, title, text, fact }, k) => (
              <div key={title} style={stagger(k)} className="flex flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_30px_60px_-45px_rgba(20,24,36,0.35)]">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700"><Icon className="h-6 w-6" /></span>
                <h3 className="mt-7 text-[22px] font-semibold tracking-[-0.01em] text-ink">{title}</h3>
                <p className="mt-3 flex-1 text-[16px] leading-relaxed text-slate-600">{text}</p>
                <p className="mt-7 inline-flex items-center gap-2 border-t border-slate-100 pt-5 text-[14px] font-medium text-ink"><span className="h-2 w-2 rounded-full bg-emerald-500" />{fact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="fonctionnement" className="scroll-mt-16 relative overflow-hidden bg-night">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(249,122,58,0.14),transparent)]" />
        <div className={cn(SECTION, "relative")}>
          <SectionHead dark eyebrow="Fonctionnement" title="De la candidature au rendez-vous." lead="Quatre étapes, dont trois que Recruit24 fait pour vous. La décision reste la vôtre." />
          <ol className="sd-stagger mt-16 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {STEPS.map((s, k) => (
              <li key={s.label} style={stagger(k)} className="flex flex-col rounded-3xl border border-white/10 bg-[linear-gradient(180deg,#22283A_0%,#181C29_100%)] p-7">
                <p className="flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#FDB48C]">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-[14px] text-white">{k + 1}</span>{s.label}
                </p>
                <p className="mt-6 text-[20px] font-semibold leading-snug text-white">{s.title}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-white/65">{s.text}</p>
                <ul className="mt-6 space-y-2 border-t border-white/10 pt-5 text-[14px] text-white/80">
                  {s.points.map((p) => <li key={p} className="flex gap-2.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />{p}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Who it is for */}
      <section id="pour-qui" className="scroll-mt-16 bg-[#F8F9FB]">
        <div className={SECTION}>
          <SectionHead eyebrow="Pour qui" title="Pour les services RH et les agences de placement." lead="Que vous recrutiez pour vous-même ou pour vos clients : Recruit24 prépare le travail. Chaque décision, c’est vous qui la prenez." />
          <div className="mt-16 grid gap-5 lg:grid-cols-2">
            {AUDIENCES.map(({ icon: Icon, tab, title, lead, points }) => (
              <div key={tab} className="sd-rise rounded-3xl border border-slate-200 bg-white p-8 sm:p-10">
                <p className="inline-flex items-center gap-2 rounded-full bg-night px-3.5 py-1.5 text-[13px] font-medium text-white"><Icon className="h-4 w-4" />{tab}</p>
                <h3 className="mt-6 text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">{title}</h3>
                <p className="mt-4 text-[17px] leading-relaxed text-slate-600">{lead}</p>
                <ul className="mt-8 space-y-5 border-t border-slate-100 pt-7">
                  {points.map(([t, d]) => (
                    <li key={t} className="flex gap-3.5">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700"><Check className="h-3.5 w-3.5" /></span>
                      <span><span className="block text-[16px] font-semibold text-ink">{t}</span><span className="mt-1 block text-[15px] leading-relaxed text-slate-600">{d}</span></span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Made for Switzerland */}
      <section id="suisse" className="scroll-mt-16 bg-white">
        <div className={SECTION}>
          <SectionHead eyebrow="Contrôle suisse" title="Fait pour le marché du travail suisse." lead="Permis, diplômes, délais de congé et certificats de travail : Recruit24 connaît les règles suisses et montre sur quoi repose chaque indication." />
          <div className="sd-stagger mt-16 grid gap-5 sm:grid-cols-2">
            {SWISS.map(({ icon: Icon, title, text }, k) => (
              <div key={title} style={stagger(k)} className="flex gap-5 rounded-3xl border border-slate-200 bg-white p-7 sm:p-8">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700"><Icon className="h-6 w-6" /></span>
                <span><span className="block text-[19px] font-semibold text-ink">{title}</span><span className="mt-2 block text-[15.5px] leading-relaxed text-slate-600">{text}</span></span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="fonctions" className="scroll-mt-16 relative overflow-hidden bg-night">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(249,122,58,0.14),transparent)]" />
        <div className={cn(SECTION, "relative")}>
          <SectionHead dark eyebrow="Fonctions" title="Tout entre la candidature et l’entretien." lead="Recruit24 automatise la routine, 24 heures sur 24 – traçable jusqu’à la ligne du certificat de travail." />
          <div className="sd-stagger mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, text }, k) => (
              <div key={title} style={stagger(k % 3)} className="rounded-3xl border border-white/10 bg-[linear-gradient(180deg,#22283A_0%,#181C29_100%)] p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/[0.07] text-[#FDB48C]"><Icon className="h-5 w-5" /></span>
                <p className="mt-6 text-[19px] font-semibold text-white">{title}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-white/60">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Languages: what is in French today */}
      <section id="langues" className="scroll-mt-16 bg-[#F8F9FB]">
        <div className={cn(SECTION, "grid items-center gap-12 lg:grid-cols-12")}>
          <div className="lg:col-span-5">
            <SectionHead left eyebrow="Langues" title="En français pour vos candidats." lead="Pour chaque poste, vous choisissez la langue : français, allemand, italien ou anglais. Les candidats vivent tout le processus dans cette langue." />
          </div>
          <div className="sd-rise rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 lg:col-span-7">
            <p className="flex items-center gap-3 text-[17px] font-semibold text-ink"><Languages className="h-5 w-5 text-brand-600" />Disponible en français</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {IN_FRENCH.map((x) => <li key={x} className="flex gap-2.5 text-[15px] text-slate-700"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />{x}</li>)}
            </ul>
            <p className="mt-7 border-t border-slate-100 pt-5 text-[14px] leading-relaxed text-slate-500">L’interface pour votre équipe – tableau de bord, profils, rapports – est pour l’instant en allemand.</p>
          </div>
        </div>
      </section>

      {/* Trust */}
      <section id="confiance" className="scroll-mt-16 bg-white">
        <div className={SECTION}>
          <SectionHead eyebrow="Confiance et protection des données" title="Ce que Recruit24 ne fait jamais." lead="Des règles claires pour l’IA dans le recrutement – pour votre équipe, votre conseiller en protection des données et vos candidats." />
          <div className="sd-stagger mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {NEVER.map(({ icon: Icon, title, text }, k) => (
              <div key={title} style={stagger(k)} className="rounded-3xl border border-slate-200 bg-white p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700"><Icon className="h-6 w-6" /></span>
                <p className="mt-7 text-[18px] font-semibold text-ink">{title}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{text}</p>
              </div>
            ))}
          </div>
          <div className="sd-rise mt-5 grid gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 text-[15px] sm:grid-cols-3">
            {[["nLPD et RGPD", "Consentements, délais de conservation, export et suppression sur demande."], ["Sécurité", "Stockage et transmission chiffrés, droits par rôle, connexion à deux facteurs."], ["Espaces séparés", "Chaque entreprise ne voit que ses propres données – strictement séparées."]].map(([t, d]) => (
              <div key={t} className="bg-[#FBFBFC] p-7"><p className="font-semibold text-ink">{t}</p><p className="mt-1.5 leading-relaxed text-slate-600">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* Who is behind it */}
      <section id="a-propos" className="scroll-mt-16 border-t border-slate-200 bg-[#F8F9FB]">
        <div className={cn(SECTION, "grid items-center gap-12 lg:grid-cols-12 lg:gap-16")}>
          <div className="sd-rise mx-auto w-full max-w-[420px] lg:col-span-5">
            <div className="relative aspect-square overflow-hidden rounded-[28px] shadow-[0_40px_80px_-45px_rgba(20,24,36,0.55)]">
              <Image src="/team/kevin-duranovic.webp" alt="Kevin Duranovic, fondateur de Recruit24" fill sizes="(min-width: 1024px) 420px, 90vw" className="object-cover" />
            </div>
          </div>
          <div className="lg:col-span-7">
            <SectionHead left eyebrow="Qui sommes-nous" title="Un nom, une adresse, un interlocuteur." />
            <blockquote className="sd-rise mt-8 border-l-2 border-brand-500 pl-5 text-[18px] leading-relaxed text-slate-700">
              « J’ai créé Recruit24 parce que de bonnes candidatures restent trop souvent en attente pendant des jours – non par manque d’intérêt, mais parce que le recrutement comporte énormément de routine. Je viens du laboratoire : comme laborantin en chimie, j’ai appris à travailler avec rigueur et à prouver chaque résultat. Recruit24 fonctionne de la même manière : chaque affirmation a sa source, et c’est toujours un humain qui décide. »
            </blockquote>
            <p className="sd-rise mt-5 text-[16px] font-semibold text-ink">Kevin Duranovic <span className="font-normal text-slate-500">· Fondateur de Recruit24</span></p>
            <ul className="sd-stagger mt-7 space-y-3">
              {["Entreprise suisse basée à Rüthi SG, dans la vallée du Rhin saint-galloise", "Mise en place et formation personnalisées avec vous", "Vos retours alimentent directement le développement"].map((x, k) => (
                <li key={x} style={stagger(k)} className="flex gap-3.5 text-[16px] leading-relaxed text-slate-700">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700"><Check className="h-3.5 w-3.5" /></span>{x}
                </li>
              ))}
            </ul>
            <div className="sd-rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/fr/demo" className="inline-flex h-11 items-center gap-2 rounded-xl bg-night px-5 text-[15px] font-semibold text-white transition hover:bg-night/90">Faisons connaissance lors d’une démo<ArrowRight className="h-4 w-4" /></Link>
              <p className="flex items-start gap-2 text-[13px] leading-relaxed text-slate-500">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                <span>{COMPANY.name} · {COMPANY.city} SG · IDE {COMPANY.uid} · <Link href="/impressum" className="underline-offset-2 hover:text-ink hover:underline">Mentions légales</Link></span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Prices (can be hidden with NEXT_PUBLIC_SHOW_PRICES=0) */}
      {SHOW_PRICES && <Prices />}

      {/* Questions */}
      <section id="faq" className="scroll-mt-16 border-t border-slate-200 bg-white">
        <div className={cn(SECTION, "grid gap-12 lg:grid-cols-12")}>
          <div className="lg:col-span-4">
            <SectionHead left eyebrow="Questions fréquentes" title="Bon à savoir." lead={<>Une autre question ? <Link href="/fr/demo" className="font-medium text-brand-700 underline-offset-4 hover:underline">Parlons-en.</Link></>} />
          </div>
          <div className="sd-stagger divide-y divide-slate-200 border-y border-slate-200 lg:col-span-8">
            {FAQ_FR.map(([q, a]) => (
              <details key={q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[17px] font-medium text-ink [&::-webkit-details-marker]:hidden">
                  {q}<ChevronDown className="h-5 w-5 shrink-0 text-slate-400 transition group-open:rotate-180" />
                </summary>
                <p className="mt-3 max-w-3xl text-[16px] leading-relaxed text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Close */}
      <section className="relative isolate overflow-hidden bg-night">
        <div aria-hidden className="sd-zoom absolute inset-0 -z-10"><Image src="/story/handshake.webp" alt="" fill sizes="100vw" className="object-cover opacity-45" /></div>
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(20,24,36,0.55),rgba(20,24,36,0.92)_75%)]" />
        <div className="sd-rise relative mx-auto max-w-4xl px-5 py-32 text-center sm:px-8 sm:py-40">
          <h2 className="text-[38px] font-semibold leading-[1.05] tracking-[-0.035em] text-white [text-wrap:balance] sm:text-[60px]">Plus de temps pour ce qui compte.</h2>
          <p className="mx-auto mt-6 max-w-xl text-[18px] leading-relaxed text-white/75 sm:text-[20px]">Recruit24 travaille 24 heures sur 24. Vous décidez – au bureau ou en déplacement, sur votre téléphone.</p>
          <StartButtons locale="fr" className="mt-10" />
        </div>
      </section>
    </main>
  );
}

function Prices() {
  const fr = (cents: number) => chf(cents, { decimals: false });
  return (
    <section id="prix" className="scroll-mt-16 border-t border-slate-200 bg-white">
      <div className={SECTION}>
        <SectionHead eyebrow="Prix" title="Des prix clairs, en francs." lead="Prix en CHF, hors TVA. En paiement annuel, vous économisez environ 17 %." />
        <div className="sd-stagger mt-16 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PLANS.map((p, k) => {
            const hot = p.id === "GROWTH";
            const t = PLAN_FR[p.id];
            const n = applicationsPerMonth(p);
            return (
              <div key={p.id} style={stagger(k)} className={cn("relative flex flex-col rounded-3xl border p-7", hot ? "border-night bg-night text-white shadow-[0_40px_80px_-40px_rgba(20,24,36,0.6)]" : "border-slate-200 bg-white")}>
                {hot && <span className="absolute -top-3 left-7 rounded-full bg-gradient-to-r from-brand-500 to-[#F97A3A] px-3 py-1 text-[12px] font-semibold text-white">Recommandé</span>}
                <p className={cn("text-[17px] font-semibold", hot ? "text-white" : "text-ink")}>{p.name}</p>
                <p className={cn("mt-1.5 min-h-[44px] text-[14px] leading-snug", hot ? "text-white/65" : "text-slate-500")}>{t.tagline}</p>
                <p className={cn("mt-4 rounded-xl px-3 py-2 text-[14px] font-semibold", hot ? "bg-white/10 text-white" : "bg-brand-50 text-brand-800")}>{n ? `Jusqu’à env. ${n.toLocaleString("de-CH")} candidatures par mois` : "Pour tous les volumes"}</p>
                <p className="mt-6 flex flex-wrap items-baseline gap-x-1.5">
                  <span className={cn("whitespace-nowrap text-[36px] font-semibold tracking-[-0.03em]", hot ? "text-white" : "text-ink")}>{p.monthlyCents ? fr(p.monthlyCents) : "Sur demande"}</span>
                  {p.monthlyCents && <span className={cn("text-[14px]", hot ? "text-white/60" : "text-slate-500")}>/ mois</span>}
                </p>
                <p className={cn("mt-1 min-h-[20px] text-[13px]", hot ? "text-white/55" : "text-slate-500")}>{p.annualMonthlyCents ? `en annuel ${fr(p.annualMonthlyCents)} / mois` : "Adapté à votre volume"}</p>
                <p className={cn("min-h-[20px] text-[13px] font-medium", hot ? "text-white/75" : "text-slate-600")}>{p.setupCents ? `${p.monthlyCents ? "Mise en place unique" : "Mise en place dès"} ${fr(p.setupCents)}` : "Mise en place sur demande"}</p>
                <Link
                  href={p.id === "ENTERPRISE" || SITE_ONLY ? "/fr/demo" : "/register"}
                  className={cn("mt-6 inline-flex h-11 items-center justify-center rounded-xl text-[15px] font-semibold transition", hot ? "bg-white text-night hover:bg-brand-50" : "border border-slate-300 text-ink hover:border-slate-400 hover:bg-slate-50")}
                >
                  {p.id === "ENTERPRISE" ? "Nous contacter" : SITE_ONLY ? "Demander une démo" : "Essai gratuit"}
                </Link>
                <ul className={cn("mt-7 flex-1 space-y-2.5 border-t pt-6 text-[14px]", hot ? "border-white/10 text-white/80" : "border-slate-100 text-slate-600")}>
                  <li className={cn("font-medium", hot ? "text-white" : "text-ink")}>{p.positions ? `${p.positions} postes ouverts` : "Postes illimités"} · {p.seats ? `${p.seats} utilisateurs` : "utilisateurs illimités"}</li>
                  {t.features.map((f) => <li key={f} className="flex gap-2.5"><Check className={cn("mt-0.5 h-4 w-4 shrink-0", hot ? "text-brand-300" : "text-brand-600")} />{f}</li>)}
                </ul>
                <p className={cn("mt-6 border-t pt-4 text-[12px] leading-relaxed", hot ? "border-white/10 text-white/50" : "border-slate-100 text-slate-500")}>
                  {p.monthlyCents
                    ? `Inclus par mois : ${p.included.VOICE_MINUTES.toLocaleString("de-CH")} minutes de téléphone IA, ${p.included.VIDEO_INTERVIEWS.toLocaleString("de-CH")} entretiens vidéo, ${p.included.CV_ANALYSES.toLocaleString("de-CH")} analyses et ${p.included.SMS.toLocaleString("de-CH")} SMS.`
                    : "Minutes de téléphone, entretiens vidéo, analyses et SMS selon les besoins."}
                </p>
              </div>
            );
          })}
        </div>
        <p className="mt-8 text-center text-[13px] leading-relaxed text-slate-500">
          Prix en CHF, hors TVA. Le nombre de candidatures est une valeur indicative : calculé avec {PHONE_MINUTES_PER_APPLICATION} minutes de téléphone par candidature, car environ 30 % des candidats mènent un entretien préliminaire d’environ 10 minutes. Chaque candidature au-delà du forfait coûte ainsi en moyenne env. {chf(extraApplicationCents())}. La mise en place comprend les postes, les questions, l’agenda, les modèles et une formation. Dépassements : {Object.entries(OVERAGE_CENTS).map(([k, o]) => `${OVERAGE_FR[k]?.[0] ?? o.label} ${chf(o.cents)} / ${OVERAGE_FR[k]?.[1] ?? o.unit}`).join(" · ")}.
        </p>
      </div>
    </section>
  );
}
