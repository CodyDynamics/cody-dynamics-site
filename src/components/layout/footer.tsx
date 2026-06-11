import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/content";

import { FooterCtaSection } from "@/components/sections/footer-cta-section";

export function Footer() {
  return (
    <footer>
      <FooterCtaSection />
      <div className="border-t border-slate-100 py-8">
        <Container>
          <p className="text-center text-sm text-cody-muted">
            {siteConfig.copyright}
          </p>
        </Container>
      </div>
    </footer>
  );
}
