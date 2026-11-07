"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import BlurReveal from "@/components/satori-ui/blur-reveal";
import { cn } from "@/lib/utils";

/**
 * The closing call to action: one sentence that blurs in when it scrolls
 * into view, one line under it and the page's main action, on the
 * emphasised surface so it is the last thing the eye lands on.
 *
 * Written against the block contract, so it takes the look of whichever
 * design system scopes it. With reduced motion the heading fades in.
 */

export type CtaLink = { label: string; href: string };

export type Cta01Props = Omit<React.ComponentProps<"section">, "title"> & {
  title?: string;
  description?: string;
  primary?: CtaLink;
  secondary?: CtaLink | null;
};

export function Cta01({
  title = "Get paid for the work you already did",
  description = "Set up in an afternoon. Free for your first three customers.",
  primary = { label: "Start free", href: "#" },
  secondary = { label: "Talk to sales", href: "#" },
  className,
  ...props
}: Cta01Props) {
  return (
    <section className={cn("@container/cta w-full px-6 py-12", className)} {...props}>
      <div className="ds-tile-emphasis mx-auto flex max-w-5xl flex-col items-center gap-5 px-6 py-14 text-center @3xl/cta:py-20">
        <BlurReveal
          as="h2"
          inView
          className="ds-title max-w-2xl text-balance [--ds-title-size:1.875rem] @3xl/cta:[--ds-title-size:2.5rem]"
        >
          {title}
        </BlurReveal>
        <p className="ds-text max-w-md text-pretty text-muted-foreground">{description}</p>
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          <Button asChild size="lg" variant="secondary">
            <a href={primary.href}>
              {primary.label}
              <ArrowRight aria-hidden="true" />
            </a>
          </Button>
          {secondary && (
            <Button asChild size="lg" variant="ghost" className="text-current hover:bg-current/10 hover:text-current">
              <a href={secondary.href}>{secondary.label}</a>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
