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

export type BeaconColor =
  | "green"
  | "blue"
  | "purple"
  | "yellow"
  | "pink"
  | "orange"
  | "red"
  | "white"
  | "black";

export type RevealDirection = "up" | "down" | "left" | "right" | "none";
export type BorderSize = "sm" | "md" | "lg" | "xl" | "full";
export type BadgeSize = "sm" | "md" | "lg";

export interface BeaconBadgeProps
  extends Omit<
    ComponentProps<typeof motion.div>,
    "children" | "initial" | "animate" | "transition"
  > {
  label?: string;
  /** Colour of the beacon dot. @default "blue" */
  beaconColor?: BeaconColor;
  /** Whether the dot pings. @default true */
  beaconPulses?: boolean;
  /** @deprecated Misspelt; use `beaconColor`. */
  beconColor?: BeaconColor;
  /** @deprecated Misspelt; use `beaconPulses`. */
  beconPulses?: boolean;
  speedReveal?: number;
  revealDirection?: RevealDirection;
  staticTheme?: "dark" | "light";
  border?: BorderSize;
  /** Text and padding step. "md" is 11px text. @default "md" */
  size?: BadgeSize;
  /** Reduced-motion behaviour; see ReducedMotion. @default "user" */
  reducedMotion?: ReducedMotion;
}

// Whole class names only: Tailwind finds classes by reading the source, so a
// class assembled at runtime (`dark:${x}`) would never be generated.
const colorMap: Record<BeaconColor, { light: string; dark: string; auto: string }> = {
  green: { light: "bg-emerald-500", dark: "bg-emerald-400", auto: "bg-emerald-500 dark:bg-emerald-400" },
  blue: { light: "bg-sky-500", dark: "bg-sky-400", auto: "bg-sky-500 dark:bg-sky-400" },
  purple: { light: "bg-purple-500", dark: "bg-purple-400", auto: "bg-purple-500 dark:bg-purple-400" },
  yellow: { light: "bg-yellow-500", dark: "bg-yellow-400", auto: "bg-yellow-500 dark:bg-yellow-400" },
  pink: { light: "bg-pink-500", dark: "bg-pink-400", auto: "bg-pink-500 dark:bg-pink-400" },
  orange: { light: "bg-orange-500", dark: "bg-orange-400", auto: "bg-orange-500 dark:bg-orange-400" },
  red: { light: "bg-red-500", dark: "bg-red-400", auto: "bg-red-500 dark:bg-red-400" },
  white: { light: "bg-zinc-200", dark: "bg-white", auto: "bg-zinc-200 dark:bg-white" },
  black: { light: "bg-black", dark: "bg-zinc-800", auto: "bg-black dark:bg-zinc-800" },
};

const borderMap: Record<BorderSize, string> = {
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  full: "rounded-full",
};

const sizeMap: Record<BadgeSize, { badge: string; dot: string; text: string }> = {
  sm: { badge: "gap-1.5 px-2.5 py-1", dot: "size-1.5", text: "text-[10px]" },
  md: { badge: "gap-2 px-3 py-1.5", dot: "size-1.5", text: "text-[11px]" },
  lg: { badge: "gap-2.5 px-4 py-2", dot: "size-2", text: "text-[13px]" },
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
  label = "50+ Components Available",
  className,
  beaconColor,
  beaconPulses,
  beconColor,
  beconPulses,
  speedReveal = 3,
  revealDirection = "up",
  staticTheme,
  border = "full",
  size = "md",
  reducedMotion = "user",
  ...props
}: BeaconBadgeProps) => {
  const color = beaconColor ?? beconColor ?? "blue";
  const pulses = beaconPulses ?? beconPulses ?? true;
  const colorClass = colorMap[color] || colorMap.blue;
  // Reduced motion keeps the fade and drops the slide, the blur and the ping.
  const reduce = useShouldReduceMotion(reducedMotion);
  const { initial, animate } = directionMap[reduce ? "none" : revealDirection];
  const sizes = sizeMap[size] ?? sizeMap.md;

  const themeClasses = {
    container:
      staticTheme === "dark"
        ? "border-white/[0.08] bg-white/[0.03]"
        : staticTheme === "light"
          ? "border-black/[0.08] bg-black/[0.03]"
          : "border-black/[0.08] bg-black/[0.03] dark:border-white/[0.08] dark:bg-white/[0.03]",
    text:
      staticTheme === "dark"
        ? "text-white/60"
        : staticTheme === "light"
          ? "text-black/60"
          : "text-black/60 dark:text-white/60",
    beacon:
      staticTheme === "dark"
        ? colorClass.dark
        : staticTheme === "light"
          ? colorClass.light
          : colorClass.auto,
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...initial }}
      animate={{ opacity: 1, ...animate }}
      transition={{
        duration: 0.5,
        ease: "easeOut",
      }}
      // One line, never wider than its parent: a long label truncates rather
      // than wrapping (the letters are separate spans, so a wrap could land
      // mid-word). The full label stays available on hover.
      title={label}
      className={cn(
        "inline-flex max-w-full items-center border backdrop-blur-sm",
        sizes.badge,
        borderMap[border],
        themeClasses.container,
        className,
      )}
      {...props}
    >
      <span className={cn("relative flex shrink-0", sizes.dot)}>
        {pulses && (
          <span
            className={`${reduce ? "" : "animate-ping"} absolute inline-flex h-full w-full rounded-full ${themeClasses.beacon} opacity-75`}
          />
        )}
        <span
          className={cn("relative inline-flex size-full rounded-full", themeClasses.beacon)}
        />
      </span>
      <motion.span
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: reduce ? 0 : 0.03 / speedReveal,
              delayChildren: 0.1,
            },
          },
        }}
        initial="hidden"
        animate="visible"
        className={cn(
          "min-w-0 overflow-hidden text-ellipsis whitespace-nowrap font-medium uppercase tracking-widest",
          sizes.text,
          themeClasses.text,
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
