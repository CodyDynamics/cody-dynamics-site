import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceCard } from "@/components/ui/service-card";
import { services } from "@/lib/content";

export function WhatWeDoSection() {
  return (
    <section
      id="product"
      className="scroll-mt-24 bg-white py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          title="What We Do"
          subtitle="End-to-end technology services for healthcare revenue cycle and enterprise platforms."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              description={service.description}
              icon={service.icon}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
