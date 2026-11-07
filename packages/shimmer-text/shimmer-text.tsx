"use client";

import { useContext, useSyncExternalStore } from "react";
import { MotionConfigContext, motion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * "user" (the default) follows a surrounding <MotionConfig reducedMotion>,
 * then the visitor's "reduce motion" device setting. "always" and "never"
 * force the calm or the full version.
 */
export type ReducedMotion = "user" | "always" | "never";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

// The prop wins, then MotionConfig, then the device setting. The device is
// read as "no" while server rendering, so hydration always matches.
function useShouldReduceMotion(mode: ReducedMotion = "user") {
  const device = useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
  const config = useContext(MotionConfigContext).reducedMotion;
  if (mode !== "user") return mode === "always";
  if (config === "always" || config === "never") return config === "always";
  return device;
}

interface ShimmerTextProps
  extends Omit<
    React.ComponentProps<"span">,
    "onAnimationStart" | "onAnimationEnd" | "onDrag" | "onDragStart" | "onDragEnd"
  > {
  /** The text to shimmer. Its colour comes from the surrounding text, or from className. */
  children: React.ReactNode;
  /** Classes for the text element, for example a text colour such as "text-emerald-600". */
  className?: string;
  /** Seconds for one sweep of the highlight across the text. */
  duration?: number;
  /** Seconds before the first sweep. Sweeps then repeat with a 1.5 second pause. */
  delay?: number;
  /** Width of the bright band, as a percentage of the sweep (0-100). @default 20 */
  spread?: number;
  /**
   * "user" follows a surrounding MotionConfig, then the visitor's reduce-motion setting.
   * "always" and "never" force the calm or the full version.
   */
  reducedMotion?: ReducedMotion;
}

const ShimmerText = ({
  children,
  className,
  style,
  duration = 1.5,
  delay = 1.5,
  spread = 20,
  reducedMotion = "user",
  ...props
}: ShimmerTextProps) => {
  // The bright band sits centred in the gradient; spread sets how wide it is.
  const band = Math.min(100, Math.max(0, spread)) / 2;
  // The sweep loops forever, so reduced motion shows the text without it.
  const reduce = useShouldReduceMotion(reducedMotion);
  if (reduce) {
    return (
      <span className={cn("inline-block", className)} style={style} {...props}>
        {children}
      </span>
    );
  }

  return (
    <motion.span
      {...props}
      // The text is painted with a gradient from its own colour (currentColor)
      // to a contrasting band, so any text colour shimmers.
      className={cn(
        "inline-block [--shimmer-contrast:rgba(255,255,255,0.6)] dark:[--shimmer-contrast:rgba(0,0,0,0.5)]",
        className,
      )}
      style={{
        ...style,
        WebkitTextFillColor: "transparent",
        background: `currentColor linear-gradient(to right, currentColor 0%, var(--shimmer-contrast) ${50 - band}%, var(--shimmer-contrast) ${50 + band}%, currentColor 100%)`,
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        backgroundRepeat: "no-repeat",
        backgroundSize: "50% 200%",
      }}
      initial={{ backgroundPositionX: "250%" }}
      animate={{ backgroundPositionX: ["-100%", "250%"] }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        repeatDelay: 1.5,
        ease: "linear",
      }}
    >
      {children}
    </motion.span>
  );
};

export default ShimmerText;
