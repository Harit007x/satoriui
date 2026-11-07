"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import BlurReveal from "@/components/satori-ui/blur-reveal";
import KineticGrid from "@/components/satori-ui/kinetic-grid";
import { cn } from "@/lib/utils";

/**
 * A landing-page hero: an announcement, a headline that blurs in word by
 * word, one line of explanation, two actions and a line of proof, over a
 * Kinetic Grid that bends under the pointer.
 *
 * Written against the block contract, so it takes the look of whichever
 * design system scopes it. The grid follows the system too: its lines are
 * the text colour and its glow is the system's action colour, re-read when
 * the theme or the system changes. With reduced motion the headline fades
 * in and the grid sends out no ripples.
 */

export type HeroLink = { label: string; href: string };

export type Hero01Props = Omit<React.ComponentProps<"section">, "title"> & {
  /** A short pill above the headline. Leave unset to hide it. */
  announcement?: HeroLink | null;
  title?: string;
  description?: string;
  primary?: HeroLink;
  secondary?: HeroLink | null;
  /** A line of proof under the actions. Leave unset to hide it. */
  note?: string | null;
  /** Turn the grid off for a plain hero. @default true */
  grid?: boolean;
};

export function Hero01({
  announcement = { label: "New: recurring billing in 30 currencies", href: "#" },
  title = "Invoices that chase themselves.",
  description = "Invoices, reminders and payments in one place, so your team spends Friday on the business instead of on overdue accounts.",
  primary = { label: "Start free", href: "#" },
  secondary = { label: "Book a demo", href: "#" },
  note = "Free for your first three customers. No card needed.",
  grid = true,
  className,
  ...props
}: Hero01Props) {
  return (
    <section
      className={cn("@container/hero relative isolate w-full overflow-hidden text-foreground", className)}
      {...props}
    >
      {grid && (
        // The grid fades out towards every edge, so the section never shows
        // where the field ends.
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{
            maskImage: "radial-gradient(ellipse 70% 65% at 50% 45%, black 30%, transparent 80%)",
            WebkitMaskImage: "radial-gradient(ellipse 70% 65% at 50% 45%, black 30%, transparent 80%)",
          }}
        >
          <KineticGrid
            accentColor="var(--ds-ink, var(--primary))"
            className="absolute inset-0"
          />
        </div>
      )}

      <div className="mx-auto flex min-h-[520px] max-w-3xl flex-col items-center justify-center gap-6 px-6 py-20 text-center @3xl/hero:min-h-[600px] @3xl/hero:py-28">
        {announcement && (
          <Badge asChild variant="outline" className="h-7 gap-2 rounded-full bg-background/70 px-3 backdrop-blur-sm">
            <a href={announcement.href}>
              <span aria-hidden="true" className="ds-ink size-1.5 rounded-full bg-current" />
              <span className="ds-small font-medium">{announcement.label}</span>
              <ArrowRight aria-hidden="true" className="size-3 text-muted-foreground" />
            </a>
          </Badge>
        )}

        {/* A display size for the system's title face: the hero is the one
            place a page's title is larger than its own scale. */}
        <BlurReveal
          as="h1"
          className="ds-title text-balance text-foreground [--ds-title-leading:1.05] [--ds-title-size:2.5rem] @2xl/hero:[--ds-title-size:3.25rem] @4xl/hero:[--ds-title-size:4rem]"
        >
          {title}
        </BlurReveal>

        <p className="ds-subtitle max-w-xl text-pretty [--ds-subtitle-leading:1.6] [--ds-subtitle-size:1rem] @2xl/hero:[--ds-subtitle-size:1.125rem]">
          {description}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button asChild size="lg">
            <a href={primary.href}>
              {primary.label}
              <ArrowRight aria-hidden="true" />
            </a>
          </Button>
          {secondary && (
            <Button asChild size="lg" variant="outline" className="bg-background/70 backdrop-blur-sm">
              <a href={secondary.href}>{secondary.label}</a>
            </Button>
          )}
        </div>

        {note && <p className="ds-meta">{note}</p>}
      </div>
    </section>
  );
}
