"use client";

import { MotionConfigContext } from "motion/react";
import {
  useState,
  useRef,
  useEffect,
  useSyncExternalStore,
  useContext,
  type ComponentProps,
  type ReactNode,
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

type ButtonSize = "xs" | "sm" | "md" | "lg";

interface CyberpunkButtonProps extends ComponentProps<"button"> {
  /** The label. */
  children?: ReactNode;
  /**
   * Colour of the box that opens across the button, as any CSS colour, including a theme
   * variable such as `var(--primary)`. @default "#ccff00"
   */
  color?: string;
  /**
   * Colour of the arrow's pixels. Unlit pixels show it at half strength. Use a light colour
   * on a dark box. @default "#0f0f0f"
   */
  pixelColor?: string;
  /** Height step: 28, 36, 48 or 60px tall, the same steps as ProButton. @default "md" */
  size?: ButtonSize;
  /**
   * "user" follows a surrounding MotionConfig, then the visitor's reduce-motion setting.
   * "always" and "never" force the calm or the full version.
   */
  reducedMotion?: ReducedMotion;
}

/**
 * Every measurement for one size step, in px. The steps match ProButton's,
 * 28, 36, 48 and 60px tall, so the two buttons line up at every size; "md"
 * matches ProButton's "md" exactly (a 40px box, 14px text). The corners stay
 * Cyberpunk's own, tighter than ProButton's.
 * `box` is always height - 2 * (inset + 1), so the coloured box stays square.
 */
const sizeMap: Record<
  ButtonSize,
  {
    height: number;
    inset: number;
    box: number;
    radius: number;
    innerRadius: number;
    font: number;
    /** Space between the box and the label. */
    labelGap: number;
    padRight: number;
    pixel: number;
    gap: number;
  }
> = {
  xs: { height: 28, inset: 2, box: 22, radius: 8, innerRadius: 5, font: 12, labelGap: 8, padRight: 12, pixel: 2, gap: 1 },
  sm: { height: 36, inset: 2, box: 30, radius: 10, innerRadius: 7, font: 13, labelGap: 10, padRight: 14, pixel: 2, gap: 2 },
  md: { height: 48, inset: 3, box: 40, radius: 12, innerRadius: 8, font: 14, labelGap: 12, padRight: 16, pixel: 3, gap: 2 },
  lg: { height: 60, inset: 3, box: 52, radius: 14, innerRadius: 10, font: 16, labelGap: 14, padRight: 20, pixel: 4, gap: 2 },
};

const ROWS = 5;
const CENTER_ROW = 2;
/** Columns per arrow: the open panel repeats arrows every SPACING columns. */
const SPACING = 5;
/** Used until the button has been measured. */
const FALLBACK_COLS = 30;

const CyberpunkButton = ({
  color = "#ccff00",
  pixelColor = "#0f0f0f",
  size = "md",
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

  const pixelColors = {
    active: pixelColor,
    inactive: `color-mix(in srgb, ${pixelColor} 55%, transparent)`,
  };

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
          paddingLeft: `${s.box + s.labelGap}px`,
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
        {children}
      </div>

      {/* The coloured box. It opens across the button on hover. */}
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
          backgroundColor: color,
          backgroundImage: isHovered
            ? `linear-gradient(to bottom, ${color}, color-mix(in oklab, ${color}, black 12%))`
            : "none",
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
