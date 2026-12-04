import { SiteFooter, SiteHeader } from "@/components/marketing/site-chrome";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-white text-ink antialiased [scroll-behavior:smooth]">
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}
