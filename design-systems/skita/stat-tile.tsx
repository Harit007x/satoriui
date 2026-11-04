import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * A KPI tile.
 *
 * At most one filled tile per row: green is the one colour Skita spends on
 * emphasis, and two filled tiles means neither is the point.
 *
 * The label is uppercase at the 3xs step because it is data *about* the
 * number rather than the number itself. The number is the one place inside
 * a card that switches to the heading face. The caption explains the number
 * and never repeats it: "Across four projects" under 34, not "34 tasks".
 *
 * Inner elements join their classes with plain strings rather than `cn()`:
 * an unconfigured tailwind-merge reads `text-3xs` as a colour and drops it
 * when `text-muted-foreground` follows.
 */
export function StatTile({
  label,
  value,
  caption,
  icon,
  filled = false,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  label: string;
  value: string;
  caption?: string;
  icon?: React.ReactNode;
  filled?: boolean;
}) {
  return (
    <div
      data-slot="stat-tile"
      data-filled={filled || undefined}
      className={cn(
        "flex flex-col gap-3 rounded-lg p-5 shadow-sm",
        filled ? "bg-primary text-primary-foreground" : "border border-border bg-card",
        className,
      )}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <p
          className={`text-3xs font-medium uppercase tracking-wider tabular-nums ${
            filled ? "text-primary-foreground/70" : "text-muted-foreground"
          }`}
        >
          {label}
        </p>
        {icon && (
          <span
            aria-hidden="true"
            className={`flex size-8 shrink-0 items-center justify-center rounded-md [&_svg]:size-4 ${
              filled ? "bg-primary-foreground/12 text-primary-foreground" : "bg-primary/10 text-primary-ink"
            }`}
          >
            {icon}
          </span>
        )}
      </div>

      <div>
        <p
          className={`font-heading text-xl font-medium tabular-nums ${
            filled ? "text-primary-foreground" : "text-foreground"
          }`}
        >
          {value}
        </p>
        {caption && (
          <p className={`mt-1 text-xs ${filled ? "text-primary-foreground/75" : "text-muted-foreground"}`}>
            {caption}
          </p>
        )}
      </div>
    </div>
  );
}
