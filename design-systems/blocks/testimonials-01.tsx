import * as React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

/**
 * Customer quotes: one featured on the emphasised surface, the rest on
 * plain tiles beside it. Each quote names a person, a role and a company,
 * because a quote nobody signed persuades nobody.
 *
 * Written against the block contract only, so it takes the look of
 * whichever design system scopes it. The first quote with `featured` takes
 * the emphasis; without one, the first quote does.
 */

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  /** Leave unset to show initials. */
  avatar?: string;
  featured?: boolean;
};

const SAMPLE: Testimonial[] = [
  {
    quote:
      "We closed the books two days faster the first month. Nobody chases invoices any more, and our customers say paying us is the easiest part of their week.",
    name: "Ines Okafor",
    role: "Head of finance, Kettle & Fern",
    featured: true,
  },
  {
    quote: "The reminders alone paid for it. Late payments went from a third of invoices to almost none.",
    name: "Tomás Ferreira",
    role: "Founder, Ridgeway",
  },
  {
    quote: "Our auditor asked for a year of records and got them in one file the same afternoon.",
    name: "Priya Raman",
    role: "Controller, Halcyon",
  },
  {
    quote: "Billing customers in their own currency stopped a whole class of support tickets.",
    name: "Jonah Weiss",
    role: "Operations lead, Stackwise",
  },
  {
    quote: "Setting it up took an afternoon. We moved two hundred customers over without a single mistake.",
    name: "Amara Lindqvist",
    role: "COO, Quill & Co",
  },
];

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export type Testimonials01Props = Omit<React.ComponentProps<"section">, "title"> & {
  eyebrow?: string;
  title?: string;
  testimonials?: Testimonial[];
};

export function Testimonials01({
  eyebrow = "Customers",
  title = "Teams that stopped chasing payments",
  testimonials = SAMPLE,
  className,
  ...props
}: Testimonials01Props) {
  const featuredIndex = Math.max(
    0,
    testimonials.findIndex((t) => t.featured),
  );
  const featured = testimonials[featuredIndex];
  const rest = testimonials.filter((_, i) => i !== featuredIndex);

  return (
    <section
      className={cn("@container/testimonials w-full px-6 py-16 @3xl/testimonials:py-24", className)}
      {...props}
    >
      <div className="mx-auto mb-12 flex max-w-2xl flex-col items-center gap-4 text-center">
        <p className="ds-label">{eyebrow}</p>
        <h2 className="ds-title text-balance text-foreground [--ds-title-size:1.875rem] @3xl/testimonials:[--ds-title-size:2.25rem]">
          {title}
        </h2>
      </div>

      <div className="mx-auto grid max-w-5xl gap-4 @3xl/testimonials:grid-cols-3">
        {featured && (
          <figure className="ds-tile-emphasis flex flex-col justify-between gap-8 p-8 @3xl/testimonials:col-span-2 @3xl/testimonials:row-span-2">
            <blockquote className="ds-title text-pretty [--ds-title-size:1.375rem] @3xl/testimonials:[--ds-title-size:1.75rem]">
              “{featured.quote}”
            </blockquote>
            <Person testimonial={featured} />
          </figure>
        )}
        {rest.map((t) => (
          <figure key={t.name} className="ds-tile flex flex-col justify-between gap-6 p-6">
            <blockquote className="ds-text text-pretty text-foreground">“{t.quote}”</blockquote>
            <Person testimonial={t} />
          </figure>
        ))}
      </div>
    </section>
  );
}

function Person({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figcaption className="flex items-center gap-3">
      <Avatar className="size-9">
        {testimonial.avatar && <AvatarImage src={testimonial.avatar} alt="" />}
        <AvatarFallback className="ds-small font-medium">{initials(testimonial.name)}</AvatarFallback>
      </Avatar>
      <span className="ds-small flex flex-col">
        <span className="font-medium">{testimonial.name}</span>
        <span className="text-muted-foreground">{testimonial.role}</span>
      </span>
    </figcaption>
  );
}
