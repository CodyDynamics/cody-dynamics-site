import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FixSystemsSection } from "@/components/sections/fix-systems-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProcessSection } from "@/components/sections/process-section";
import { TeamInsightsSection } from "@/components/sections/team-insights-section";
import { TechnologySection } from "@/components/sections/technology-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { TrustedBySection } from "@/components/sections/trusted-by-section";
import { WhatWeDoSection } from "@/components/sections/what-we-do-section";

export default function Home() {
  return (
    <main>
      <div className="relative">
        <Header />
        <HeroSection />
      </div>
      <TrustedBySection />
      <FixSystemsSection />
      <WhatWeDoSection />
      <div id="pricing" className="scroll-mt-24" aria-hidden />
      <TechnologySection />
      <ProcessSection />
      <TestimonialsSection />
      <TeamInsightsSection />
      <Footer />
    </main>
  );
}
