"use client";

import { MotionConfigContext } from "motion/react";
import {
  useState,
  useRef,
  useEffect,
  useSyncExternalStore,
  useContext,
  type ComponentProps,
} from "react";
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


type PixelColor = "lime" | "bloodred" | "sky";
type PixelShade = "white" | "black";
type ButtonSize = "sm" | "md" | "lg";

interface CyberpunkButtonProps extends ComponentProps<"button"> {
  buttonColor?: PixelColor;
  pixelColor?: PixelShade;
  /** Label. `children` takes precedence when both are given. */
  buttonText?: string;
  /** Height step: 44, 52 or 64px tall. @default "lg" */
  size?: ButtonSize;
  /** Reduced-motion behaviour; see ReducedMotion. @default "user" */
  reducedMotion?: ReducedMotion;
}

const colorMap: Record<PixelColor, string> = {
  lime: "#ccff00",
  bloodred: "#f03030",
  sky: "#007bff",
};

const gradientMap: Record<PixelColor, string> = {
  lime: "linear-gradient(to bottom, #ccff00, #b3e600)",
  bloodred: "linear-gradient(to bottom, #f03030, #e11d2e)",
  sky: "linear-gradient(to bottom, #007bff, #0056b3)",
};

const pixelShadeMap: Record<PixelShade, { active: string; inactive: string }> =
  {
    white: {
      active: "rgba(255,255,255,1)",
      inactive: "rgba(255,255,255,0.55)",
    },
    black: {
      active: "rgba(15,15,15,1)",
      inactive: "rgba(15,15,15,0.55)",
    },
  };

/** Every measurement for one size step, in px. "lg" is the original button. */
const sizeMap: Record<
  ButtonSize,
  {
    height: number;
    inset: number;
    box: number;
    radius: number;
    innerRadius: number;
    font: number;
    padRight: number;
    pixel: number;
    gap: number;
  }
> = {
  sm: { height: 44, inset: 4, box: 36, radius: 10, innerRadius: 7, font: 14, padRight: 16, pixel: 2, gap: 2 },
  md: { height: 52, inset: 4, box: 44, radius: 11, innerRadius: 8, font: 16, padRight: 20, pixel: 3, gap: 2 },
  lg: { height: 64, inset: 4, box: 56, radius: 12, innerRadius: 8, font: 18, padRight: 24, pixel: 3, gap: 2 },
};

const ROWS = 5;
const CENTER_ROW = 2;
/** Columns per arrow: the open panel repeats arrows every SPACING columns. */
const SPACING = 5;
/** Used until the button has been measured. */
const FALLBACK_COLS = 30;

const CyberpunkButton = ({
  buttonColor = "lime",
  pixelColor = "black",
  buttonText = "Book a demo",
  size = "lg",
  reducedMotion = "user",
  children,
  className,
  style,
  type = "button",
  disabled,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
  ...props
}: CyberpunkButtonProps) => {
  const [hoverState, setIsHovered] = useState(false);
  // A disabled button never opens.
  const isHovered = hoverState && !disabled;
  const [shimmerPhase, setShimmerPhase] = useState(0);
  const [activeArrow, setActiveArrow] = useState(0);
  // Reduced motion: the arrows hold still and hover snaps open without sliding.
  const reduce = useShouldReduceMotion(reducedMotion);
  const s = sizeMap[size];

  // The open panel fills the button, so the number of arrows follows the
  // button's width instead of a fixed 30 columns. Measured on an invisible
  // layer the size of the panel, so the button's own ref stays free.
  const panelRef = useRef<HTMLDivElement>(null);
  const [panelWidth, setPanelWidth] = useState(0);
  useEffect(() => {
    const node = panelRef.current;
    if (!node || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([entry]) => setPanelWidth(entry.contentRect.width));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const step = s.pixel + s.gap;
  const fit = panelWidth ? Math.floor((panelWidth - 16 + s.gap) / step) : FALLBACK_COLS;
  const colsHovered = Math.max(SPACING, fit - (fit % SPACING));
  const totalArrows = colsHovered / SPACING;

  useEffect(() => {
    if (isHovered || reduce) return;
    const timer = setInterval(() => {
      setShimmerPhase((prev) => (prev + 1) % (SPACING + 3));
    }, 110);
    return () => clearInterval(timer);
  }, [isHovered, reduce]);

  useEffect(() => {
    if (!isHovered || reduce) return;
    const timer = setInterval(() => {
      setActiveArrow((prev) => (prev + 1) % totalArrows);
    }, 120);
    return () => clearInterval(timer);
  }, [isHovered, reduce, totalArrows]);

  const isPixelActiveHovered = (r: number, c: number) => {
    const rowOffset = r - CENTER_ROW;
    const diagonalShift = Math.abs(rowOffset);
    const arrowIndex = Math.floor(c / SPACING);
    const phase = c % SPACING;

    const isHead =
      r === CENTER_ROW && (phase === SPACING - 1 || phase === SPACING - 2);

    const isDiagonal =
      r !== CENTER_ROW &&
      (phase === SPACING - 1 - diagonalShift ||
        phase === SPACING - 2 - diagonalShift);

    return { active: isHead || isDiagonal, arrowIndex };
  };

  const pixelColors = pixelShadeMap[pixelColor];

  const renderPixels = (cols: number, colorFor: (r: number, c: number) => string) => (
    <div style={{ display: "grid", gap: `${s.gap}px` }}>
      {Array.from({ length: ROWS }).map((_, r) => (
        <div key={r} style={{ display: "flex", gap: `${s.gap}px` }}>
          {Array.from({ length: cols }).map((_, c) => (
            <div
              key={`${r}-${c}`}
              style={{
                width: `${s.pixel}px`,
                height: `${s.pixel}px`,
                borderRadius: "1px",
                flexShrink: 0,
                backgroundColor: colorFor(r, c),
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );

  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:opacity-50",
        className,
      )}
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        maxWidth: "100%",
        backgroundColor: "#0a0a0a",
        borderRadius: `${s.radius}px`,
        padding: `${s.inset}px`,
        border: "1px solid #262626",
        height: `${s.height}px`,
        cursor: disabled ? "not-allowed" : "pointer",
        transition: "border-color 0.3s",
        overflow: "hidden",
        ...style,
      }}
      onMouseEnter={(e) => {
        setIsHovered(true);
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        setIsHovered(false);
        onMouseLeave?.(e);
      }}
      // Keyboard focus opens it like hover does; a mouse click does not.
      onFocus={(e) => {
        if (e.currentTarget.matches(":focus-visible")) setIsHovered(true);
        onFocus?.(e);
      }}
      onBlur={(e) => {
        setIsHovered(false);
        onBlur?.(e);
      }}
      {...props}
    >
      {/* Invisible layer the size of the open panel, measured for its width. */}
      <div
        ref={panelRef}
        aria-hidden="true"
        style={{ position: "absolute", inset: `${s.inset}px`, pointerEvents: "none", visibility: "hidden" }}
      />

      {/* Label: truncates rather than overflowing a narrow parent. */}
      <div
        style={{
          minWidth: 0,
          overflow: "hidden",
          textOverflow: "ellipsis",
          paddingLeft: `${s.box + 16}px`,
          paddingRight: `${s.padRight}px`,
          whiteSpace: "nowrap",
          color: "white",
          fontSize: `${s.font}px`,
          fontWeight: 500,
          letterSpacing: "-0.02em",
          fontFamily: "system-ui",
          transition: reduce ? "opacity 0.3s" : "opacity 0.3s, transform 0.3s",
          opacity: isHovered ? 0 : 1,
          transform:
            isHovered && !reduce ? "translateX(-8px)" : "translateX(0)",
        }}
      >
        {children ?? buttonText}
      </div>

      {/* COLORED BOX */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: `${s.inset}px`,
          top: `${s.inset}px`,
          bottom: `${s.inset}px`,
          width: isHovered ? `calc(100% - ${s.inset * 2}px)` : `${s.box}px`,
          transition: reduce ? "none" : "width 0.5s cubic-bezier(0.2,0,0,1)",
          borderRadius: `${s.innerRadius}px`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          backgroundColor: colorMap[buttonColor],
          backgroundImage: isHovered ? gradientMap[buttonColor] : "none",
        }}
      >
        {isHovered
          ? renderPixels(colsHovered, (r, c) => {
              const { active, arrowIndex } = isPixelActiveHovered(r, c);
              if (!active) return "transparent";
              const isHighlighted = reduce || arrowIndex === activeArrow;
              return isHighlighted ? pixelColors.active : pixelColors.inactive;
            })
          : renderPixels(SPACING, (r, c) => {
              const { active } = isPixelActiveHovered(r, c);
              if (!active) return "transparent";
              const isShimmering = reduce || c % SPACING === shimmerPhase % SPACING;
              return isShimmering ? pixelColors.active : pixelColors.inactive;
            })}
      </div>
    </button>
  );
};

export default CyberpunkButton;
