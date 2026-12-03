import { AudiencePage } from "@/components/marketing/audience";

export const metadata = {
  title: "Für HR-Abteilungen",
  description: "Recruit24 prüft jede Bewerbung, führt das KI-Vorabgespräch und bucht den Termin – rund um die Uhr. Arbeitet mit Ihrem ATS, Entscheide auch unterwegs auf dem Handy.",
  alternates: { canonical: "/hr-abteilung" },
};

export default function HrPage() {
  return <AudiencePage id="hr" />;
}
