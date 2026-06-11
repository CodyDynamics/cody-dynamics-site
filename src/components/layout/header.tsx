"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { navLinks, siteConfig } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <Container>
        <div className="flex h-20 items-center justify-between gap-4">
          <Link
            href="/"
            className="text-lg font-semibold tracking-tight text-white sm:text-xl"
          >
            {siteConfig.name}
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-white/90 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="#"
              className={cn(
                buttonVariants({ variant: "ghost", tone: "dark", size: "sm" })
              )}
            >
              Register
            </Link>
            <Link
              href="#"
              className={cn(
                buttonVariants({
                  variant: "heroOutline",
                  size: "sm",
                })
              )}
            >
              Login
            </Link>
            <Button variant="hero" size="sm" render={<Link href="#" />}>
              Get Started
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg p-2 text-white md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>

        {mobileOpen ? (
          <div className="border-t border-white/10 pb-6 md:hidden">
            <nav className="flex flex-col gap-4 pt-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-white/90"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-6 flex flex-col gap-3">
              <Link
                href="#"
                className={cn(
                  buttonVariants({ variant: "ghost", tone: "dark" }),
                  "justify-center"
                )}
              >
                Register
              </Link>
              <Link
                href="#"
                className={cn(
                  buttonVariants({ variant: "heroOutline" }),
                  "justify-center"
                )}
              >
                Login
              </Link>
              <Link
                href="#"
                className={cn(
                  buttonVariants({ variant: "hero" }),
                  "justify-center"
                )}
              >
                Get Started
              </Link>
            </div>
          </div>
        ) : null}
      </Container>
    </header>
  );
}
