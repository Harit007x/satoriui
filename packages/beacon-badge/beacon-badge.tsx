"use client";
import { useContext, useSyncExternalStore, type ComponentProps } from "react";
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


export type RevealDirection = "up" | "down" | "left" | "right" | "none";
export type BadgeRadius = "sm" | "md" | "lg" | "xl" | "full";
export type BadgeSize = "sm" | "md" | "lg";

export interface BeaconBadgeProps
  extends Omit<
    ComponentProps<typeof motion.div>,
    "children" | "color" | "initial" | "animate" | "transition"
  > {
  /** Text inside the badge. Plain text only: it is split into letters for the reveal. */
  children: string;
  /**
   * Colour of the beacon dot, as any CSS colour, including a theme variable such as
   * `var(--primary)`. @default "#0ea5e9"
   */
  color?: string;
  /** Whether the dot pings. @default true */
  pulse?: boolean;
  /** Seconds to wait before the badge appears. @default 0 */
  delay?: number;
  /** Seconds between one letter and the next as the label unblurs. @default 0.01 */
  stagger?: number;
  /** Which way the badge slides in from. "none" only fades. */
  revealDirection?: RevealDirection;
  /** Corner radius, from a slight rounding ("sm") to a pill ("full"). */
  radius?: BadgeRadius;
  /** Text and padding step: 9.5, 10 or 11.5px text, about 20, 24 or 28px tall. @default "md" */
  size?: BadgeSize;
  /**
   * "user" follows a surrounding MotionConfig, then the visitor's reduce-motion setting.
   * "always" and "never" force the calm or the full version.
   */
  reducedMotion?: ReducedMotion;
}

const radiusMap: Record<BadgeRadius, string> = {
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  full: "rounded-full",
};

const sizeMap: Record<BadgeSize, { badge: string; dot: string; text: string }> = {
  sm: { badge: "gap-1.5 px-2 py-0.5", dot: "size-1.5", text: "text-[9.5px]" },
  md: { badge: "gap-1.5 px-2.5 py-1", dot: "size-1.5", text: "text-[10px]" },
  lg: { badge: "gap-2 px-3 py-1.5", dot: "size-1.5", text: "text-[11.5px]" },
};

const directionMap: Record<
  RevealDirection,
  { initial: { x: number; y: number }; animate: { x: number; y: number } }
> = {
  up: { initial: { x: 0, y: 20 }, animate: { x: 0, y: 0 } },
  down: { initial: { x: 0, y: -20 }, animate: { x: 0, y: 0 } },
  left: { initial: { x: 20, y: 0 }, animate: { x: 0, y: 0 } },
  right: { initial: { x: -20, y: 0 }, animate: { x: 0, y: 0 } },
  none: { initial: { x: 0, y: 0 }, animate: { x: 0, y: 0 } },
};

const BeaconBadge = ({
  children,
  className,
  style,
  color = "#0ea5e9",
  pulse = true,
  delay = 0,
  stagger = 0.01,
  revealDirection = "up",
  radius = "full",
  size = "md",
  reducedMotion = "user",
  ...props
}: BeaconBadgeProps) => {
  const label = children ?? "";
  // Reduced motion keeps the fade and drops the slide, the blur and the ping.
  const reduce = useShouldReduceMotion(reducedMotion);
  const { initial, animate } = directionMap[reduce ? "none" : revealDirection];
  const sizes = sizeMap[size] ?? sizeMap.md;

  return (
    <motion.div
      initial={{ opacity: 0, ...initial }}
      animate={{ opacity: 1, ...animate }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
      // One line, never wider than its parent: a long label truncates rather
      // than wrapping (the letters are separate spans, so a wrap could land
      // mid-word). The full label stays available on hover.
      title={label}
      // Border, fill and text are all drawn from the surrounding text colour,
      // so the badge suits a light page, a dark page or a dark section in a
      // light page without being told which.
      className={cn(
        "inline-flex max-w-full items-center border border-current/[0.08] bg-current/[0.03] backdrop-blur-sm",
        sizes.badge,
        radiusMap[radius],
        className,
      )}
      style={{ ...style, ["--beacon" as string]: color }}
      {...props}
    >
      <span className={cn("relative flex shrink-0", sizes.dot)}>
        {pulse && (
          <span
            className={cn(
              "absolute inline-flex size-full rounded-full bg-(--beacon) opacity-75",
              !reduce && "animate-ping",
            )}
          />
        )}
        <span className="relative inline-flex size-full rounded-full bg-(--beacon)" />
      </span>
      <motion.span
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: reduce ? 0 : stagger,
              delayChildren: delay + 0.1,
            },
          },
        }}
        initial="hidden"
        animate="visible"
        className={cn(
          "min-w-0 overflow-hidden text-ellipsis whitespace-nowrap font-medium uppercase tracking-wider text-current/60",
          sizes.text,
        )}
      >
        <span className="sr-only">{label}</span>
        {label.split("").map((char, index) => (
          <motion.span
            key={index}
            variants={{
              hidden: reduce
                ? { opacity: 0 }
                : { opacity: 0, filter: "blur(10px)", y: 5 },
              visible: {
                opacity: 1,
                ...(reduce ? {} : { filter: "blur(0px)", y: 0 }),
                transition: {
                  duration: 0.4,
                },
              },
            }}
            className="inline-block"
            aria-hidden="true"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </motion.span>
    </motion.div>
  );
};

export default BeaconBadge;
