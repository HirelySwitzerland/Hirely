import { SiteFooter, SiteHeader } from "@/components/marketing/site-chrome";

/** The French website for the Romandie: same look as the German one, own header and footer. */
export default function FrenchLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="fr" className="bg-white text-ink antialiased [scroll-behavior:smooth]">
      <SiteHeader locale="fr" />
      {children}
      <SiteFooter locale="fr" />
    </div>
  );
}
