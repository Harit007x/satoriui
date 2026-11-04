import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * A KPI tile.
 *
 * At most one filled tile per row: that is the single point of emphasis the
 * brand colour is allowed per view, and two of them means neither works. The
 * filled tile takes elev-md plus a 1px white inset highlight at its top edge
 * (Apple's key-light trick) instead of a border.
 *
 * The label is uppercase mono because it is data *about* the number rather
 * than the number itself. The caption explains the number and never repeats
 * it: "Total active users" under 34, not "34 users".
 *
 * Inner elements join their classes with plain strings rather than `cn()`:
 * an unconfigured tailwind-merge reads `text-title1` as a colour and drops it
 * when `text-foreground` follows.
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
        "flex flex-col gap-3 rounded-card squircle p-5",
        filled
          ? "keylight bg-brand text-on-brand"
          : "border border-separator bg-surface shadow-(--ds-elev-sm)",
        className,
      )}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <p className={`mono-label ${filled ? "text-on-brand/70" : "text-tertiary"}`}>{label}</p>
        {icon && (
          <span
            aria-hidden="true"
            className={`flex size-8 shrink-0 items-center justify-center rounded-control squircle [&_svg]:size-[18px] ${
              filled ? "bg-on-brand/12 text-on-brand" : "bg-action-tint text-action"
            }`}
          >
            {icon}
          </span>
        )}
      </div>

      <div>
        <p className={`text-title1 tabular ${filled ? "text-on-brand" : "text-foreground"}`}>
          {value}
        </p>
        {caption && (
          <p className={`mt-1 text-subhead ${filled ? "text-on-brand/75" : "text-muted-foreground"}`}>
            {caption}
          </p>
        )}
      </div>
    </div>
  );
}
