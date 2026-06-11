import Image from "next/image";

import { CheckList } from "@/components/ui/check-list";
import { Container } from "@/components/ui/container";
import { imageUrls, technologyContent } from "@/lib/content";

export function TechnologySection() {
  return (
    <section className="relative overflow-hidden bg-cody-purple py-20 sm:py-24">
      <Image
        src="/images/technology.png"
        alt=""
        fill
        className="object-cover object-center"
        sizes="100vw"
      />
      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              {technologyContent.title}
            </h2>
            <CheckList
              items={technologyContent.checklist}
              tone="white"
              className="mt-8"
            />
            <div className="mt-10">
              <h3 className="text-lg font-semibold text-white">
                {technologyContent.gainsTitle}
              </h3>
              <CheckList
                items={technologyContent.gains}
                columns={2}
                tone="white"
                className="mt-4"
              />
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-square">
            <Image
              src={imageUrls.vrIllustration}
              alt="Person using VR technology with digital interfaces"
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
