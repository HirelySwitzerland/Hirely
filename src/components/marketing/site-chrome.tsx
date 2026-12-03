import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/ui";
import { COMPANY, PUBLIC_DEMO, SHOW_PRICES, SITE_ONLY } from "@/lib/site";
import { cn } from "@/lib/utils";

/*
 * Header and footer of the website, in German (/) and French (/fr). Each has a DE/FR switch.
 * The app itself, the privacy notice and the imprint are in German; the French footer says so.
 */

export type SiteLocale = "de" | "fr";

type NavItem = { href: string; label: string; wide?: boolean };

const NAV: Record<SiteLocale, NavItem[]> = {
  de: [
    { href: "/#vorteile", label: "Vorteile" },
    { href: "/#fuer-wen", label: "Für wen", wide: true },
    { href: "/#funktionen", label: "Funktionen" },
    { href: "/#zeugnisse", label: "Zeugnisse" },
    { href: "/#rechner", label: "Ersparnis" },
    { href: "/#preise", label: "Preise" },
    { href: "/#vertrauen", label: "Datenschutz", wide: true },
    { href: "/#fragen", label: "Fragen" },
  ],
  fr: [
    { href: "/fr#avantages", label: "Avantages" },
    { href: "/fr#fonctionnement", label: "Fonctionnement" },
    { href: "/fr#pour-qui", label: "Pour qui", wide: true },
    { href: "/fr#suisse", label: "Suisse" },
    { href: "/fr#prix", label: "Prix" },
    { href: "/fr#confiance", label: "Protection des données", wide: true },
    { href: "/fr#faq", label: "FAQ" },
  ],
};

const T = {
  de: { home: "Recruit24 Startseite", mainNav: "Hauptnavigation", demo: "Demo vereinbaren", demoShort: "Demo", start: "Jetzt starten", startShort: "Starten", demoHref: "/demo", langLabel: "Sprache" },
  fr: { home: "Recruit24 accueil", mainNav: "Navigation principale", demo: "Demander une démo", demoShort: "Démo", start: "Commencer", startShort: "Commencer", demoHref: "/fr/demo", langLabel: "Langue" },
};

/** «DE | FR» – the current language highlighted. */
export function LanguageSwitch({ locale, className }: { locale: SiteLocale; className?: string }) {
  return (
    <nav aria-label={T[locale].langLabel} className={cn("flex items-center rounded-lg border border-white/15 p-0.5 text-[12px] font-semibold", className)}>
      {(["de", "fr"] as const).map((l) => (
        <Link key={l} href={l === "de" ? "/" : "/fr"} hrefLang={l} lang={l} aria-current={l === locale ? "page" : undefined}
          className={cn("rounded-md px-2 py-1 uppercase transition", l === locale ? "bg-white/15 text-white" : "text-white/60 hover:text-white")}>
          {l}
        </Link>
      ))}
    </nav>
  );
}

export function SiteHeader({ locale }: { locale: SiteLocale }) {
  const t = T[locale];
  const nav = NAV[locale].filter((n) => SHOW_PRICES || !/#(preise|prix)$/.test(n.href));
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-night/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:gap-6 sm:px-8">
        <Link href={locale === "fr" ? "/fr" : "/"} aria-label={t.home} className="shrink-0">
          <Logo onDark className="h-9 sm:h-10" />
        </Link>
        <nav className="hidden items-center gap-6 text-[14px] font-medium text-white/70 lg:flex xl:gap-8" aria-label={t.mainNav}>
          {/* on small laptops the menu keeps one line: the «wide» items appear from 1280 px */}
          {nav.map((n) => <a key={n.href} href={n.href} className={cn("whitespace-nowrap transition hover:text-white", n.wide && "hidden xl:inline")}>{n.label}</a>)}
        </nav>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <LanguageSwitch locale={locale} />
          {(!SITE_ONLY || PUBLIC_DEMO) && <Link href="/login" className="hidden h-9 items-center rounded-lg border border-white/20 px-3.5 text-[14px] font-medium text-white/90 transition hover:border-white/40 hover:text-white min-[400px]:inline-flex">Login</Link>}
          <Link href={SITE_ONLY ? t.demoHref : "/register"} className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg bg-white px-3.5 text-[14px] font-semibold text-night shadow-sm transition hover:bg-brand-50">
            {SITE_ONLY
              ? <><span className="sm:hidden">{t.demoShort}</span><span className="hidden sm:inline">{t.demo}</span></>
              : <><span className="hidden sm:inline">{t.start}</span><span className="sm:hidden">{t.startShort}</span></>}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}

type Col = { title: string; links: [string, string][] };

function footerCols(locale: SiteLocale): Col[] {
  if (locale === "fr") {
    return [
      { title: "Produit", links: [["/fr#fonctionnement", "Fonctionnement"], ["/fr#avantages", "Avantages"], ["/fr#pour-qui", "Pour qui"], ["/fr#fonctions", "Fonctions"], ["/fr#suisse", "Fait pour la Suisse"], ...(SHOW_PRICES ? [["/fr#prix", "Prix"] as [string, string]] : [])] },
      { title: "Entreprises", links: [["/fr/demo", "Demander une démo"], ...(PUBLIC_DEMO ? [["/login", "Démo en ligne (en allemand)"] as [string, string]] : [])] },
      { title: "Confiance", links: [["/fr#a-propos", "Qui sommes-nous"], ["/fr#confiance", "Sécurité"], ["/fr#faq", "Questions fréquentes"], ["/datenschutz", "Protection des données (DE)"], ["/impressum", "Mentions légales (DE)"]] },
    ];
  }
  return [
    { title: "Produkt", links: [["/#ablauf", "So funktioniert's"], ["/#vorteile", "Vorteile"], ["/hr-abteilung", "HR-Abteilungen"], ["/personalberatung", "Personalberatungen"], ["/#funktionen", "Funktionen"], ["/#mobil", "Auf dem Handy"], ["/#hoerprobe", "Hörprobe"], ["/#rechner", "Ersparnis-Rechner"], ...(SHOW_PRICES ? [["/#preise", "Preise"] as [string, string]] : []), ...(SITE_ONLY ? [] : [["/careers/helvetic-engineering", "Beispiel-Karriereseite"] as [string, string]])] },
    { title: "Für Unternehmen", links: SITE_ONLY ? [["/demo", "Demo vereinbaren"], ...(PUBLIC_DEMO ? [["/login", "Online-Demo öffnen"] as [string, string]] : [])] : [["/register", "Konto erstellen"], ["/login", "Anmelden"], ["/demo", "Demo vereinbaren"]] },
    { title: "Vertrauen", links: [["/#ueber-uns", "Über uns"], ["/#vertrauen", "Sicherheit"], ["/#fragen", "Häufige Fragen"], ["/datenschutz", "Datenschutzerklärung"], ["/impressum", "Impressum"], ["/fr", "Version française"]] },
  ];
}

const FOOT = {
  de: { about: "Recruiting rund um die Uhr – automatisiert. Entwickelt in der Schweiz für HR-Abteilungen, Personalvermittler und Headhunter.", legal: "revDSG- & DSGVO-konform · Jeden Entscheid trifft ein Mensch.", prices: "Preise in CHF, exkl. MwSt." },
  fr: { about: "Le recrutement 24 heures sur 24 – automatisé. Développé en Suisse pour les services RH, les agences de placement et les chasseurs de têtes.", legal: "Conforme à la nLPD et au RGPD · Chaque décision est prise par un humain.", prices: "Prix en CHF, hors TVA." },
};

export function SiteFooter({ locale }: { locale: SiteLocale }) {
  const f = FOOT[locale];
  return (
    <footer className="border-t border-slate-200 bg-[#F8F9FB]">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo className="h-11" />
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-slate-600">{f.about}</p>
          <p className="mt-6 text-[13px] text-slate-500">{f.legal}</p>
        </div>
        {footerCols(locale).map((c) => (
          <div key={c.title} className="md:col-span-2 lg:col-span-2">
            <p className="text-[13px] font-semibold uppercase tracking-wider text-slate-900">{c.title}</p>
            <ul className="mt-4 space-y-2.5 text-[15px] text-slate-600">
              {c.links.map(([href, label]) => (
                <li key={href}>{href.includes("#") ? <a href={href} className="hover:text-ink">{label}</a> : <Link href={href} className="hover:text-ink">{label}</Link>}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-200">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-[13px] text-slate-500 sm:flex-row sm:justify-between sm:px-8">
          <span>© {new Date().getFullYear()} Recruit24 · {COMPANY.name}, {COMPANY.city.replace(/^\d+\s*/, "")} SG</span>
          {SHOW_PRICES && <span>{f.prices}</span>}
        </div>
      </div>
    </footer>
  );
}
