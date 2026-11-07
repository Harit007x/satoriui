"use client";

import * as React from "react";
import { BellRing, CreditCard, FileText, Globe2, LineChart, ShieldCheck } from "lucide-react";
import SlideUpReveal from "@/components/satori-ui/slide-up-reveal";
import { cn } from "@/lib/utils";

/**
 * A feature grid: an eyebrow, a heading that slides up word by word when it
 * scrolls into view, and up to six features, each an icon, a name and one
 * sentence on what it saves the reader.
 *
 * Written against the block contract, so it takes the look of whichever
 * design system scopes it. Pass your own `features`; any lucide icon (or
 * any element) works as the icon.
 */

export type Feature = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

const SAMPLE: Feature[] = [
  {
    icon: <FileText />,
    title: "Invoices in a minute",
    description: "Start from the last one you sent. Line items, tax and terms carry over, and the total checks itself.",
  },
  {
    icon: <BellRing />,
    title: "Reminders that sound like you",
    description: "Polite on day one, firmer on day ten, and they stop the moment the customer pays.",
  },
  {
    icon: <CreditCard />,
    title: "Card, bank and wallet",
    description: "Customers pay from the invoice in the way they prefer. Money lands in two working days.",
  },
  {
    icon: <Globe2 />,
    title: "Thirty currencies",
    description: "Bill in the customer's currency and get paid in yours, at the rate shown on the invoice.",
  },
  {
    icon: <LineChart />,
    title: "Cash flow at a glance",
    description: "See what is due this week, who is late and what next month looks like, without a spreadsheet.",
  },
  {
    icon: <ShieldCheck />,
    title: "Ready for the auditor",
    description: "Every change is logged with who made it and when. Export a year of records in one file.",
  },
];

export type Features01Props = Omit<React.ComponentProps<"section">, "title"> & {
  eyebrow?: string;
  title?: string;
  description?: string;
  features?: Feature[];
};

export function Features01({
  eyebrow = "Features",
  title = "Everything between sending and getting paid",
  description = "Duebird covers the whole path of an invoice, so nothing falls between two tools.",
  features = SAMPLE,
  className,
  ...props
}: Features01Props) {
  return (
    <section className={cn("@container/features w-full px-6 py-16 @3xl/features:py-24", className)} {...props}>
      <div className="mx-auto mb-12 flex max-w-2xl flex-col items-center gap-4 text-center">
        <p className="ds-label">{eyebrow}</p>
        {/* Each word rises inside its own mask; the padding gives descenders
            room in that mask and the negative margin keeps the line height. */}
        <h2 className="ds-title max-w-xl text-foreground [--ds-title-size:1.875rem] @3xl/features:[--ds-title-size:2.25rem]">
          <SlideUpReveal inView className="justify-center" wordClassName="-mb-[0.2em]" charClassName="pb-[0.2em]">
            {title}
          </SlideUpReveal>
        </h2>
        <p className="ds-subtitle text-pretty">{description}</p>
      </div>

      <ul className="mx-auto grid max-w-5xl gap-4 @2xl/features:grid-cols-2 @4xl/features:grid-cols-3">
        {features.map((feature) => (
          <li key={feature.title} className="ds-tile flex flex-col gap-4 p-6">
            <span aria-hidden="true" className="ds-well flex size-10 items-center justify-center [&_svg]:size-5">
              {feature.icon}
            </span>
            <div className="flex flex-col gap-1.5">
              <h3 className="ds-text font-semibold text-foreground">{feature.title}</h3>
              <p className="ds-small text-muted-foreground">{feature.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
