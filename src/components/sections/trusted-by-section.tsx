import { Container } from "@/components/ui/container";
import { LogoCloud } from "@/components/ui/logo-cloud";
import { trustedByContent } from "@/lib/content";

export function TrustedBySection() {
  return (
    <section
      id="resources"
      className="scroll-mt-24 bg-cody-surface py-16 sm:py-20"
    >
      <Container>
        <LogoCloud
          title={trustedByContent.title}
          logos={[...trustedByContent.logos]}
        />
      </Container>
    </section>
  );
}
