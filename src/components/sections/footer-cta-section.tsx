import { Bot } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { footerCtaContent, siteConfig } from "@/lib/content";

export function FooterCtaSection() {
  return (
    <section className="border-t border-slate-100 bg-white py-12">
      <Container>
        <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-slate-100 bg-cody-surface px-6 py-8 sm:flex-row sm:px-10">
          <div className="flex items-center gap-4">
            <div className="flex size-12 items-center justify-center rounded-xl bg-cody-blue/10 text-cody-blue">
              <Bot className="size-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-cody-muted">
                {siteConfig.name}
              </p>
              <p className="text-lg font-semibold text-slate-900">
                {footerCtaContent.title}
              </p>
            </div>
          </div>
          <Button variant="outline" size="lg" render={<Link href="#" />}>
            Get Started
          </Button>
        </div>
      </Container>
    </section>
  );
}
