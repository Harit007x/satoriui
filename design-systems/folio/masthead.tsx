import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * The top of a Folio page, set like a magazine masthead: a small-caps
 * kicker, a serif italic title, a standfirst, and a full ink rule under it.
 *
 * Actions sit on the title row. The kicker names the section the page
 * belongs to ("Reports", "Q3"), never repeats the title.
 */
export function Masthead({
  kicker,
  title,
  standfirst,
  actions,
  className,
  ...props
}: Omit<React.ComponentProps<"header">, "title"> & {
  kicker?: string;
  title: string;
  /** One or two sentences under the title. */
  standfirst?: string;
  actions?: React.ReactNode;
}) {
  return (
    <header
      data-slot="masthead"
      className={cn("mb-8 border-b border-[var(--ds-rule-strong)] pb-5", className)}
      {...props}
    >
      {kicker && (
        <p className="mb-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-[var(--ds-red-ink)]">
          {kicker}
        </p>
      )}
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <h1 className="font-editorial text-[40px] leading-[1.02] tracking-[-0.01em] italic text-foreground">{title}</h1>
        {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
      </div>
      {standfirst && (
        <p className="mt-3 max-w-[60ch] text-[16px] leading-relaxed text-[var(--ds-text-secondary)]">{standfirst}</p>
      )}
    </header>
  );
}
