import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Delay per square, in cycle order, NOT in DOM order.
 *
 * The grid fills top-left, top-right, bottom-left, bottom-right, so these run
 * the pulse clockwise: TL, TR, BR, BL. Sorting them to 0 / 0.2 / 0.4 / 0.6
 * would draw a Z, which looks like the obvious fix and is not one.
 */
const DELAYS = ["0s", "0.2s", "0.6s", "0.4s"];

/**
 * A four-square cascade, for work that takes minutes rather than moments.
 *
 * A spinner says "wait" and turns at the same rate whether a request is one
 * second or four minutes from returning. This says "something is
 * progressing": the pulse travels, so a glance shows the page is alive
 * without implying it is nearly done. Use a spinner inside buttons; use this
 * where an agent, an import or a render is running.
 *
 * Squares paint in `currentColor`, so it takes the colour of whatever it sits
 * in. Size it with one class: cells are fractions and the gap a percentage.
 * The keyframes (`ds-skita-cascade`) live in skita.css.
 */
export function CascadeLoader({
  className,
  label = "Loading",
  ...props
}: React.ComponentProps<"div"> & { label?: string }) {
  return (
    <div
      role="status"
      aria-label={label}
      className={cn("grid size-[23px] grid-cols-2 grid-rows-2 gap-[13%]", className)}
      {...props}
    >
      {DELAYS.map((delay) => (
        <span
          key={delay}
          className="rounded-[2px] bg-current animate-[ds-skita-cascade_1.6s_ease-in-out_infinite] motion-reduce:animate-none motion-reduce:opacity-40"
          style={{ animationDelay: delay }}
        />
      ))}
    </div>
  );
}
