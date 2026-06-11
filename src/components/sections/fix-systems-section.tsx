import { Calendar } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { CheckList } from "@/components/ui/check-list";
import { Container } from "@/components/ui/container";
import { fixSystemsContent, imageUrls } from "@/lib/content";

export function FixSystemsSection() {
  return (
    <section id="solutions" className="scroll-mt-24 py-20 sm:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
            <Image
              src={imageUrls.heroCollab}
              alt="Healthcare team collaborating over technology"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>

          <div>
            <h2 className="text-3xl font-bold tracking-tight text-cody-blue sm:text-4xl">
              {fixSystemsContent.title}
            </h2>
            <div className="mt-6 space-y-4">
              {fixSystemsContent.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 40)}
                  className="leading-relaxed text-slate-600"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <CheckList
              items={fixSystemsContent.checklist}
              className="mt-8"
            />
            <div className="mt-10">
              <Button variant="soft" size="lg" render={<Link href="#" />}>
                <Calendar className="size-4" />
                Schedule a Consultation
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
