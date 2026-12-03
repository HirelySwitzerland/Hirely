import { ChevronDown } from "lucide-react";
import { SITE_ONLY } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Questions and answers of the website, shared by the home page and the pages per audience. */
export const FAQ: [string, string][] = [
  ["Was erledigt Recruit24 – und was bleibt bei uns?", "Recruit24 prüft Bewerbungen, führt das Vorabgespräch, fasst zusammen und vereinbart Termine – rund um die Uhr. Bei Ihnen bleibt, was zählt: entscheiden, wen Sie kennenlernen, und die Gespräche selbst führen. Zu- und Absagen trifft immer ein Mensch – das ist technisch so eingebaut."],
  ["Funktioniert Recruit24 auch auf dem Handy?", "Ja. Recruit24 läuft im Browser auf Computer, Tablet und Handy, ohne App-Installation. Auf dem Handy legen Sie Recruit24 mit «Zum Home-Bildschirm» wie eine App ab. Auch Bewerbende brauchen nur ihr Handy: Sie bewerben sich, führen das Vorabgespräch und wählen den Termin – ohne Konto."],
  ["Was liest Recruit24 aus einer Bewerbung?", "Alles, was eingereicht wird: Lebenslauf, Anschreiben, Arbeitszeugnisse und Diplome, dazu die Antworten im Formular und das Vorabgespräch. Jede Aussage, die Recruit24 daraus ableitet, ist mit Dokument und Zeile verknüpft – ein Klick zeigt die markierte Stelle. Arbeitszeugnisse bekommen zusätzlich eine Note von 1 bis 6."],
  ["Wissen Bewerbende, dass sie mit einer KI sprechen?", "Ja, immer. Die KI stellt sich zu Beginn als KI vor, erklärt, dass am Schluss ein Mensch entscheidet, und fragt nach dem Einverständnis zur Aufnahme."],
  ["Deutet Recruit24 die Zeugnissprache?", "Ja, als Einschätzung. Recruit24 kennt die üblichen, abgestuften Formulierungen und gibt jedem Arbeitszeugnis eine Note nach Schweizer Skala für Leistung, Verhalten und Schluss – mit jedem Satz, auf dem sie beruht, und mit Hinweisen auf das, was fehlt. Weil Zeugnisse in der Schweiz wahr und wohlwollend sein müssen und die Formulierungen nicht überall gleich verwendet werden, zeigt Recruit24 auch, wie sicher die Note ist. Entscheiden tun Sie."],
  ["Prüft Recruit24 Bewilligung und ausländische Abschlüsse?", "Ja, mit dem Schweiz-Check. Er zeigt bei jeder Bewerbung, welche Bewilligung die Person angibt – C, B, G, L und weitere – und was Sie als Arbeitgeber vorher erledigen müssen. Ausländische Abschlüsse ordnet er der Schweizer Stufe zu, etwa einen deutschen Gesellenbrief als vergleichbar mit EFZ, und aus der Kündigungsfrist berechnet er den frühesten Eintritt. Recruit24 stützt sich dabei nur auf Angaben der Person; die Herkunft leitet es nie aus dem Namen ab."],
  ["Wie steht es um den Datenschutz?", "Recruit24 ist auf das Schweizer Datenschutzgesetz (revDSG) und die DSGVO ausgelegt: Einwilligungen, Aufbewahrungsfristen, Export und Löschung auf Anfrage, lückenloses Protokoll. Daten werden verschlüsselt gespeichert und übertragen. Speicherort und Auftragsverarbeitung regeln wir mit Ihnen im Vertrag."],
  ["Wir sind Personalvermittler – passt Recruit24 für uns?", "Ja. Recruit24 übernimmt die Erstqualifikation: Unterlagen prüfen, Vorabgespräch führen, Verfügbarkeit und Lohnvorstellung erfassen, Termine vereinbaren. Pro Kunde führen Sie einen eigenen Bereich mit getrennten Daten. Für Ihre Kunden erstellen Sie mit einem Klick ein Kandidatendossier – auf Wunsch anonymisiert."],
  ["In welchen Sprachen führt Recruit24 die Gespräche?", "Auf Deutsch, Französisch, Italienisch und Englisch – pro Stelle einstellbar. Inserate, Nachrichten und das Bewerbungsformular gibt es in denselben Sprachen."],
  ["Woher kommen die Bewerbungen?", "Von überall, wo Ihre Stelle steht: Karriereseite, Google-Jobsuche, LinkedIn, Indeed, jobs.ch, jobup.ch oder Ihr bestehendes Bewerbermanagement. Jeder Kanal hat einen eigenen Bewerbungs-Link – so sehen Sie, welcher sich lohnt."],
  ["Brauchen wir ein neues Bewerbermanagement?", "Nein. Recruit24 arbeitet mit Ihrem bestehenden System zusammen, zum Beispiel Personio, Abacus oder SuccessFactors. Ohne System nutzen Sie die mitgelieferte Karriereseite."],
  ["Wie schnell sind wir startklar?", "Die erste Stelle ist in rund zehn Minuten eingerichtet: Stichworte eingeben, Recruit24 schlägt Inserat, Anforderungen und Interviewfragen vor, Sie passen an und veröffentlichen."],
  ["Was passiert nach den 14 Testtagen?", "Sie wählen einen Plan, der zu Ihrem Recruiting passt. Für die Testphase brauchen Sie keine Kreditkarte."],
];

/** The answers to the given questions (matched by the start of the question), in the given order. */
export function faqFor(starts: string[]): [string, string][] {
  return starts.map((q) => FAQ.find(([x]) => x.startsWith(q))).filter((x): x is [string, string] => !!x);
}

/** Questions as an accordion; without the free-trial question on the website-only site. */
export function FaqList({ items, className }: { items: [string, string][]; className?: string }) {
  return (
    <div className={cn("sd-stagger divide-y divide-slate-200 border-y border-slate-200", className)}>
      {items.filter(([q]) => !(SITE_ONLY && q.includes("Testtagen"))).map(([q, a]) => (
        <details key={q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[17px] font-medium text-ink [&::-webkit-details-marker]:hidden">
            {q}<ChevronDown className="h-5 w-5 shrink-0 text-slate-400 transition group-open:rotate-180" />
          </summary>
          <p className="mt-3 max-w-3xl text-[16px] leading-relaxed text-slate-600">{a}</p>
        </details>
      ))}
    </div>
  );
}
