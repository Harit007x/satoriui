import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * A figure, the way an annual report sets one: the number large in serif
 * italic, a small-caps label above it, a sentence of context below, and a
 * rule on top instead of a box.
 *
 * `change` is shown as text with a sign, never as colour alone. Set
 * `emphasis` on at most one figure per row: it takes the vermilion.
 */
export function Figure({
  label,
  value,
  caption,
  change,
  emphasis = false,
  className,
  ...props
}: React.ComponentProps<"figure"> & {
  label: string;
  value: string;
  caption?: string;
  /** A signed change, such as "+12%" or "−0.4 pts". */
  change?: string;
  emphasis?: boolean;
}) {
  return (
    <figure
      data-slot="figure"
      data-emphasis={emphasis || undefined}
      className={cn(
        "flex flex-col gap-2 border-t-2 pt-3",
        emphasis ? "border-[var(--ds-red)]" : "border-[var(--ds-rule-strong)]",
        className,
      )}
      {...props}
    >
      <figcaption className="font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
        {label}
      </figcaption>
      <p
        className={`font-editorial text-[48px] leading-none tracking-[-0.01em] italic tabular-nums ${
          emphasis ? "text-[var(--ds-red-ink)]" : "text-foreground"
        }`}
      >
        {value}
      </p>
      {(caption || change) && (
        <p className="text-[13.5px] leading-snug text-muted-foreground">
          {change && <span className="mr-1.5 font-mono text-[12px] text-foreground">{change}</span>}
          {caption}
        </p>
      )}
    </figure>
  );
}
