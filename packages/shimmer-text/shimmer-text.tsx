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

type Variant =
  | "default"
  | "secondary"
  | "destructive"
  | "red"
  | "blue"
  | "green"
  | "yellow"
  | "purple"
  | "pink"
  | "orange"
  | "cyan"
  | "indigo"
  | "violet"
  | "rose"
  | "amber"
  | "lime"
  | "emerald"
  | "sky"
  | "slate"
  | "fuchsia";

interface ShimmerTextProps {
  children: React.ReactNode;
  className?: string;
  variant?: Variant;
  duration?: number;
  delay?: number;
  /** Width of the bright band, as a percentage of the sweep (0-100). @default 20 */
  spread?: number;
  /** Reduced-motion behaviour; see ReducedMotion. @default "user" */
  reducedMotion?: ReducedMotion;
}

const variantMap: Record<Variant, string> = {
  default: "",
  secondary: "text-secondary-foreground",
  destructive: "text-destructive dark:text-destructive-foreground",
  red: "text-red-600 dark:text-red-400",
  blue: "text-blue-600 dark:text-blue-400",
  green: "text-green-600 dark:text-green-400",
  yellow: "text-yellow-600 dark:text-yellow-400",
  purple: "text-purple-600 dark:text-purple-400",
  pink: "text-pink-600 dark:text-pink-400",
  orange: "text-orange-600 dark:text-orange-400",
  cyan: "text-cyan-600 dark:text-cyan-400",
  indigo: "text-indigo-600 dark:text-indigo-400",
  violet: "text-violet-600 dark:text-violet-400",
  rose: "text-rose-600 dark:text-rose-400",
  amber: "text-amber-600 dark:text-amber-400",
  lime: "text-lime-600 dark:text-lime-400",
  emerald: "text-emerald-600 dark:text-emerald-400",
  sky: "text-sky-600 dark:text-sky-400",
  slate: "text-slate-600 dark:text-slate-400",
  fuchsia: "text-fuchsia-600 dark:text-fuchsia-400",
};

export function ShimmerText({
  children,
  className,
  variant = "default",
  duration = 1.5,
  delay = 1.5,
  spread = 20,
  reducedMotion = "user",
}: ShimmerTextProps) {
  // The bright band sits centred in the gradient; spread sets how wide it is.
  const band = Math.min(100, Math.max(0, spread)) / 2;
  // The sweep loops forever, so reduced motion shows the text without it.
  const reduce = useShouldReduceMotion(reducedMotion);
  if (reduce) {
    return (
      <div className="group overflow-hidden">
        <div className={cn("inline-block", variantMap[variant], className)}>
          <span>{children}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="group overflow-hidden">
      <div>
        <motion.div
          className={cn(
            "inline-block [--shimmer-contrast:rgba(255,255,255,0.6)] dark:[--shimmer-contrast:rgba(0,0,0,0.5)]",
            variantMap[variant],
            className,
          )}
          style={
            {
              WebkitTextFillColor: "transparent",
              background:
                `currentColor linear-gradient(to right, currentColor 0%, var(--shimmer-contrast) ${50 - band}%, var(--shimmer-contrast) ${50 + band}%, currentColor 100%)`,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              backgroundRepeat: "no-repeat",
              backgroundSize: "50% 200%",
            } as React.CSSProperties
          }
          initial={{
            backgroundPositionX: "250%",
          }}
          animate={{
            backgroundPositionX: ["-100%", "250%"],
          }}
          transition={{
            duration: duration,
            delay: delay,
            repeat: Infinity,
            repeatDelay: 1.5,
            ease: "linear",
          }}
        >
          <span>{children}</span>
        </motion.div>
      </div>
    </div>
  );
}

export default ShimmerText;
