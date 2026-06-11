import Image from "next/image";

import { Container } from "@/components/ui/container";
import { imageUrls, teamInsightsContent } from "@/lib/content";

export function TeamInsightsSection() {
  return (
    <section id="company" className="scroll-mt-24 py-20 sm:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-10">
            {teamInsightsContent.blocks.map((block) => (
              <div key={block.title}>
                <h3 className="text-xl font-bold text-cody-blue">
                  {block.title}
                </h3>
                <p className="mt-3 leading-relaxed text-slate-600">
                  {block.description}
                </p>
              </div>
            ))}
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl lg:aspect-[5/4]">
            <Image
              src={imageUrls.boardroom}
              alt="Modern boardroom with digital data displays"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
