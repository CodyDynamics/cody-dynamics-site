import { Container } from "@/components/ui/container";
import { ProcessCard } from "@/components/ui/process-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { processSteps } from "@/lib/content";

export function ProcessSection() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          title="A Structured Process That Delivers Results"
          subtitle="From discovery to optimization—every phase is designed to reduce risk and maximize measurable outcomes."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <ProcessCard
              key={step.title}
              title={step.title}
              description={step.description}
              accentColor={step.accentColor}
              image={step.image}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
