"use client";

import { MotionConfigContext } from "motion/react";
import { cn } from "@/lib/utils";
import {
  useState,
  useEffect,
  useSyncExternalStore,
  useContext,
  type ComponentProps,
} from "react";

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

type PixelColor = "emerald" | "sky" | "rose";
type ButtonSize = "xs" | "sm" | "md" | "lg";

interface ProButtonProps extends ComponentProps<"button"> {
  /** Label. `children` takes precedence when both are given. */
  text?: string;
  pixelColor?: PixelColor;
  size?: ButtonSize;
  /** Reduced-motion behaviour; see ReducedMotion. @default "user" */
  reducedMotion?: ReducedMotion;
}

interface BoxProps {
  pixelColor: PixelColor;
  size: ButtonSize;
  reduce: boolean;
}

const colorMap: Record<PixelColor, string> = {
  rose: "bg-gradient-to-b from-[#f03030] to-[#e11d2e]",
  sky: "bg-gradient-to-b from-[#007bff] to-blue-600",
  emerald: "bg-gradient-to-b from-emerald-600 to-emerald-700",
};

// One fixed size per step. These used to grow at the sm and lg viewport
// breakpoints, which made a "sm" button desktop-large even inside a small
// card; a button's size should come from its prop, not the screen.
const sizeConfig = {
  xs: {
    button: "rounded-[10px] py-0.5 pl-0.5 pr-4 gap-2",
    text: "text-[12px]",
    box: "size-8 rounded-[6px]",
    pixel: "size-[3px]",
    gridGap: "gap-[1px]",
    shadow:
      "shadow-[inset_0_1px_2px_rgba(0,0,0,0.2),0_8px_10px_-5px_rgba(0,0,0,0.1),0_4px_4px_-5px_rgba(0,0,0,0.04)]",
    boxShadow:
      "shadow-[inset_0_1px_1px_rgba(255,255,255,0.5),0_4px_6px_rgba(0,0,0,0.35)]",
  },
  sm: {
    button: "rounded-[14px] py-1 pl-1 pr-5 gap-3",
    text: "text-[14px]",
    box: "size-10 rounded-[8px]",
    pixel: "size-[4px]",
    gridGap: "gap-[2px]",
    shadow:
      "shadow-[inset_0_2px_4px_rgba(0,0,0,0.2),0_16px_20px_-5px_rgba(0,0,0,0.1),0_8px_8px_-5px_rgba(0,0,0,0.04)]",
    boxShadow:
      "shadow-[inset_0_2px_2px_rgba(255,255,255,0.5),0_8px_12px_rgba(0,0,0,0.35)]",
  },
  md: {
    button: "rounded-[18px] py-1.5 pl-1.5 pr-8 gap-6",
    text: "text-[18px]",
    box: "size-14 rounded-[12px]",
    pixel: "size-[4px]",
    gridGap: "gap-[3px]",
    shadow:
      "shadow-[inset_0_2px_4px_rgba(0,0,0,0.2),0_20px_25px_-5px_rgba(0,0,0,0.1),0_10px_10px_-5px_rgba(0,0,0,0.04)]",
    boxShadow:
      "shadow-[inset_0_2px_2px_rgba(255,255,255,0.5),0_10px_16px_rgba(0,0,0,0.35)]",
  },
  lg: {
    button: "rounded-[24px] py-2 pl-2 pr-10 gap-8",
    text: "text-[26px]",
    box: "size-20 rounded-[18px]",
    pixel: "size-[6px]",
    gridGap: "gap-[5px]",
    shadow:
      "shadow-[inset_0_3px_6px_rgba(0,0,0,0.25),0_25px_30px_-5px_rgba(0,0,0,0.15),0_12px_12px_-5px_rgba(0,0,0,0.06)]",
    boxShadow:
      "shadow-[inset_0_3px_3px_rgba(255,255,255,0.5),0_14px_20px_rgba(0,0,0,0.4)]",
  },
};

const ProButton = ({
  text = "Pro Button",
  className,
  pixelColor = "sky",
  size = "sm",
  reducedMotion = "user",
  children,
  type = "button",
  ...props
}: ProButtonProps) => {
  const s = sizeConfig[size];
  // Reduced motion parks the arrow centred in the box instead of looping it.
  const reduce = useShouldReduceMotion(reducedMotion);

  return (
    <button
      type={type}
      className={cn(
        "relative inline-flex max-w-full items-center cursor-pointer shadow-sm shadow-gray-100/10",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-50",
        "bg-gradient-to-b from-[#303030] to-black",
        s.shadow,
        s.button,
        className,
      )}
      {...props}
    >
      <Box pixelColor={pixelColor} size={size} reduce={reduce} />
      <span className={cn("min-w-0 truncate text-white font-normal tracking-[0.025em]", s.text)}>
        {children ?? text}
      </span>
    </button>
  );
};

const Box = ({ pixelColor, size, reduce }: BoxProps) => {
  const [frame, setFrame] = useState(0);
  const s = sizeConfig[size];

  useEffect(() => {
    if (reduce) return;
    const timer = setInterval(() => {
      setFrame((prev) => (prev + 1) % 9);
    }, 150);
    return () => clearInterval(timer);
  }, [reduce]);

  const getPattern = (offset: number) => {
    const pattern: boolean[][] = [];
    for (let i = 0; i < 5; i++) {
      const row: boolean[] = [];
      for (let j = 0; j < 5; j++) {
        const pos = j - offset;
        const isArrow =
          (i === 2 && pos >= 0 && pos <= 4) ||
          (i === 1 && pos === 3) ||
          (i === 0 && pos === 2) ||
          (i === 3 && pos === 3) ||
          (i === 4 && pos === 2);
        row.push(isArrow && pos >= 0 && pos <= 4);
      }
      pattern.push(row);
    }
    return pattern;
  };

  const currentPattern = getPattern(reduce ? 0 : frame - 5);

  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex shrink-0 items-center justify-center",
        s.boxShadow,
        s.box,
        colorMap[pixelColor],
      )}
    >
      <div className={cn("grid grid-cols-5 grid-rows-5", s.gridGap)}>
        {[0, 1, 2, 3, 4].map((row) =>
          [0, 1, 2, 3, 4].map((col) => {
            const isActive = currentPattern[row][col];
            return (
              <div
                key={`${row}-${col}`}
                className={cn(
                  "transition-colors duration-150 ease-in",
                  s.pixel,
                  isActive ? "bg-white/95" : "bg-white/15",
                )}
              />
            );
          }),
        )}
      </div>
    </div>
  );
};

export default ProButton;
