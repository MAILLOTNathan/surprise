import { FaqSection } from "@/components/site/faq-section";
import { Hero } from "@/components/site/hero";
import { LetterSection } from "@/components/site/letter-section";
import { MissionSection } from "@/components/site/mission-section";
import { SiteFooter } from "@/components/site/site-footer";
import { VoucherSection } from "@/components/site/voucher-section";

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <VoucherSection />
      <MissionSection />
      <LetterSection />
      <FaqSection />
      <SiteFooter />
    </main>
  );
}
