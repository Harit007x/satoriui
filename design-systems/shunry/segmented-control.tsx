"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Switching between views of the same content. Two to four options.
 *
 * Apple's segmented control: the thumb slides and the track never animates.
 * The thumb is a real positioned element rather than a per-option background,
 * which is the only way to get the slide. A background that cross-fades
 * between two segments reads as two separate things blinking.
 *
 * The track has its own ground, `track`, and that is what makes the control
 * legible. On `sunken` (three points off the warm canvas, identical to it in
 * dark) the unselected half vanished into the page. `track` steps away from
 * the canvas, down in light and up in dark, with the thumb on `raised` above
 * it, which says where the control ends with no line at all.
 *
 * For more than four options, or options that need a description, use Select
 * or RadioGroup instead.
 */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  size = "md",
  className,
  "aria-label": ariaLabel,
}: {
  options: { value: T; label: string; icon?: React.ReactNode }[];
  value: T;
  onChange: (value: T) => void;
  size?: "sm" | "md";
  className?: string;
  "aria-label": string;
}) {
  const index = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  );

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn(
        "relative isolate inline-grid w-fit rounded-control squircle bg-track p-0.5",
        size === "sm" ? "h-7" : "h-9",
        className,
      )}
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      {/* The thumb: sized to one column and translated by whole columns, so
          it stays correct whatever the container width turns out to be. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0.5 left-0.5 -z-10 rounded-[6px] squircle bg-raised shadow-(--ds-elev-xs) transition-transform duration-(--ds-dur-layout) ease-(--ds-ease)"
        style={{
          width: `calc((100% - 4px) / ${options.length})`,
          transform: `translateX(${index * 100}%)`,
        }}
      />
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option.value)}
            // Plain string, not cn(): an unconfigured tailwind-merge reads
            // `text-subhead` as a colour and drops it next to `text-foreground`.
            className={[
              "z-10 inline-flex items-center justify-center gap-1.5 rounded-[6px] px-3 font-medium outline-none",
              "transition-colors duration-(--ds-dur-hover) ease-(--ds-ease)",
              "focus-visible:shadow-(--ds-focus-ring)",
              "[&_svg]:size-4 [&_svg]:shrink-0",
              size === "sm" ? "text-footnote" : "text-subhead",
              selected ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            ].join(" ")}
          >
            {option.icon}
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
