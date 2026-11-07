"use client";

import { motion, useScroll } from "motion/react";
import { cn } from "@/lib/utils";

interface ScrollTrackerProps extends Omit<React.ComponentProps<typeof motion.div>, "color"> {
  /** Height of the bar in pixels. */
  thickness?: number;
  /**
   * Colour of the bar, as any CSS colour, including a theme variable.
   * @default "var(--primary)"
   */
  color?: string;
  /** Pin the bar to the top or the bottom edge. */
  position?: "top" | "bottom";
  /**
   * A ref to a scrolling element to track instead of the page. The bar then sits inside
   * that element's nearest positioned parent instead of the viewport.
   */
  container?: React.RefObject<HTMLElement | null>;
}

function ScrollTracker({
  thickness = 4,
  color = "var(--primary)",
  position = "top",
  container,
  className,
  style,
  ...props
}: ScrollTrackerProps) {
  const { scrollYProgress } = useScroll({ container });

  return (
    <motion.div
      data-ui="scroll-tracker"
      className={cn(
        "absolute inset-x-0 z-50 origin-left",
        !container && "fixed",
        position === "top" ? "top-0" : "bottom-0",
        className,
      )}
      style={{ backgroundColor: color, height: thickness, ...style, scaleX: scrollYProgress }}
      {...props}
    />
  );
}

export default ScrollTracker;
