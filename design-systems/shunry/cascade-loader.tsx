import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Delay per square, in cycle order, NOT in DOM order.
 *
 * The grid fills top-left, top-right, bottom-left, bottom-right, so these run
 * the pulse CLOCKWISE around the square: TL, TR, BR, BL. Sorting them into
 * 0/0.2/0.4/0.6 would read as a Z, which is why it is worth saying that it is
 * not the obvious fix it looks like.
 */
const DELAYS = ["0s", "0.2s", "0.6s", "0.4s"];

/**
 * A four-square cascade, for work that takes minutes rather than moments.
 *
 * A spinner says "wait" at the same rate whether a request is one second from
 * returning or four minutes. The cascade says "something is progressing": the
 * pulse travels, so a glance tells you the page is alive without implying it
 * is nearly done. Squares paint in `currentColor`, so it takes the colour of
 * whatever it sits in. Sized by the caller: the cells are fractions and the
 * gap a percentage, so one size class scales the whole thing.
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
          className="rounded-[2px] bg-current animate-[ds-shunry-cascade_1.6s_ease-in-out_infinite] motion-reduce:animate-none motion-reduce:opacity-40"
          style={{ animationDelay: delay }}
        />
      ))}
    </div>
  );
}
