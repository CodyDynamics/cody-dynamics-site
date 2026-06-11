import { Rocket } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { CheckList } from "@/components/ui/check-list";
import { Container } from "@/components/ui/container";
import { heroContent } from "@/lib/content";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-cody-navy">
      <Image
        src="/images/hero-bg.png"
        alt=""
        fill
        priority
        className="object-cover object-center sm:object-right"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-cody-navy/70 via-cody-navy/20 to-transparent"
        aria-hidden
      />
      <Container className="relative z-10 pb-24 pt-32 lg:pb-32 lg:pt-40">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              {heroContent.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
              {heroContent.description}
            </p>
            <CheckList
              items={heroContent.features}
              columns={2}
              tone="white"
              className="mt-8"
            />
            <div className="mt-10">
              <Button variant="hero" size="lg" render={<Link href="#" />}>
                Get Started
              </Button>
            </div>
          </div>

          <div className="relative flex flex-col items-start gap-8 sm:flex-row sm:justify-between lg:flex-col lg:items-end lg:pt-8">
            <Rocket
              className="size-14 shrink-0 text-white/30 sm:size-16 lg:absolute lg:-top-4 lg:right-8 lg:size-20"
              strokeWidth={1}
            />
            <div className="space-y-8 sm:space-y-10">
              {heroContent.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-lg text-white/70">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
