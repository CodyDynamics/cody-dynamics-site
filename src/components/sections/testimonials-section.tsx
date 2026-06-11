import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { TestimonialCard } from "@/components/ui/testimonial-card";
import { testimonials } from "@/lib/content";

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-24 bg-cody-surface py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          title="Trusted by revenue-cycle leaders"
          subtitle="Healthcare organizations rely on Cody Dynamics to modernize platforms and improve financial outcomes."
        />
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.name}
              quote={testimonial.quote}
              name={testimonial.name}
              role={testimonial.role}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
