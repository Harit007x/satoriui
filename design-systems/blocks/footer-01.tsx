"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

/**
 * A site footer: the brand and one line about it, a newsletter sign-up,
 * columns of links, and a bottom row with the copyright and legal links.
 *
 * Written against the block contract only, so it takes the look of
 * whichever design system scopes it. The form calls `onSubscribe` with the
 * address, or posts to `action` when you give one.
 */

export type FooterLink = { label: string; href: string };
export type FooterColumn = { title: string; links: FooterLink[] };

const SAMPLE: FooterColumn[] = [
  {
    title: "Product",
    links: [
      { label: "Invoices", href: "#" },
      { label: "Reminders", href: "#" },
      { label: "Payments", href: "#" },
      { label: "Pricing", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Customers", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Help centre", href: "#" },
      { label: "API docs", href: "#" },
      { label: "Status", href: "#" },
      { label: "Changelog", href: "#" },
    ],
  },
];

const LEGAL: FooterLink[] = [
  { label: "Privacy", href: "#" },
  { label: "Terms", href: "#" },
  { label: "Security", href: "#" },
];

export type Footer01Props = React.ComponentProps<"footer"> & {
  brand?: string;
  tagline?: string;
  columns?: FooterColumn[];
  legal?: FooterLink[];
  /** Where the newsletter form posts. */
  action?: React.ComponentProps<"form">["action"];
  /** Called with the address when the form is submitted without an `action`. */
  onSubscribe?: (email: string) => void;
  /** The newsletter form's heading and line. Pass null to hide the form. */
  newsletter?: { title: string; description: string } | null;
};

export function Footer01({
  brand = "Duebird",
  tagline = "Invoices, reminders and payments for teams that would rather not chase.",
  columns = SAMPLE,
  legal = LEGAL,
  action,
  onSubscribe,
  newsletter = { title: "The monthly ledger", description: "One email a month on getting paid faster." },
  className,
  ...props
}: Footer01Props) {
  const id = React.useId();
  const [sent, setSent] = React.useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (action) return;
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    onSubscribe?.(String(email ?? ""));
    setSent(true);
  };

  return (
    <footer className={cn("@container/footer w-full border-t px-6 pt-14 pb-8", className)} {...props}>
      <div className="mx-auto flex max-w-5xl flex-col gap-12">
        <div className="grid gap-10 @3xl/footer:grid-cols-[1.4fr_2fr]">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className="ds-mark flex size-7 items-center justify-center text-xs">
                  {brand.charAt(0)}
                </span>
                <span className="ds-text font-semibold text-foreground">{brand}</span>
              </span>
              <p className="ds-small max-w-xs text-muted-foreground">{tagline}</p>
            </div>

            {newsletter && (
              <form action={action} onSubmit={onSubmit} className="flex max-w-sm flex-col gap-2">
                <Label htmlFor={`${id}-email`} className="ds-text font-medium">
                  {newsletter.title}
                </Label>
                <p id={`${id}-hint`} className="ds-small text-muted-foreground">
                  {newsletter.description}
                </p>
                <div className="flex gap-2 pt-1">
                  <Input
                    id={`${id}-email`}
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    aria-describedby={`${id}-hint`}
                    required
                  />
                  <Button type="submit" variant="outline">
                    Subscribe
                  </Button>
                </div>
                <p role="status" className="ds-small ds-ink min-h-5">
                  {sent ? "Thanks. The next issue is on its way to you." : ""}
                </p>
              </form>
            )}
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 @md/footer:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title} className="flex flex-col gap-3">
                <p className="ds-label">{column.title}</p>
                <ul className="flex flex-col gap-2">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="ds-small text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-3 border-t pt-6 @2xl/footer:flex-row @2xl/footer:items-center @2xl/footer:justify-between">
          <p className="ds-meta">
            &copy; {new Date().getFullYear()} {brand}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legal.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="ds-meta transition-colors hover:text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
