"use client";

import { MotionConfigContext } from "motion/react";
import React, { useEffect, useRef, useCallback, useSyncExternalStore, useContext } from "react";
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


/**
 * Calls onChange(true) while `element` is on screen (or within 200px of it)
 * and the tab is showing, and onChange(false) otherwise, so an animation
 * loop can sleep while nobody can see it. Returns a function that stops
 * watching.
 */
function watchVisibility(element: Element, onChange: (visible: boolean) => void) {
  let onScreen = true;
  let last: boolean | null = null;
  const update = () => {
    const visible = onScreen && document.visibilityState === "visible";
    if (visible !== last) onChange((last = visible));
  };
  const observer =
    typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(
          ([entry]) => {
            onScreen = entry.isIntersecting;
            update();
          },
          { rootMargin: "200px" },
        )
      : null;
  observer?.observe(element);
  document.addEventListener("visibilitychange", update);
  update();
  return () => {
    observer?.disconnect();
    document.removeEventListener("visibilitychange", update);
  };
}

interface Dot {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  baseOpacity: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  /** Pixels per second, so the ring moves at the same pace at any frame rate. */
  speed: number;
  width: number;
  active: boolean;
}

// Sizes are tuned for a full-screen background. Smaller containers scale them
// down so a card shows the same field of dots, not a few oversized ones.
const GRID_SPACING = 45;
const DOT_RADIUS = 1.5;
const PUSH_RADIUS = 130;
const MAX_PUSH_DISTANCE = 45;
const SPIKE_LINE_OPACITY = 0.85;
const SPIKE_LINE_WIDTH = 2.5;
const RIPPLE_SPEED = 900; // px per second
const RIPPLE_WIDTH = 120;
const RIPPLE_PUSH = 40;

/** Containers at least this tall (or wide) get the full-size grid. */
const REFERENCE_SIZE = 720;
const MIN_SCALE = 0.45;

interface Metrics {
  scale: number;
  spacing: number;
  push: number;
  maxPush: number;
  rippleSpeed: number;
  rippleWidth: number;
  ripplePush: number;
  /** Dots, glows and lines shrink more gently than distances. */
  stroke: number;
}

function getMetrics(w: number, h: number): Metrics {
  const scale = Math.min(1, Math.max(MIN_SCALE, Math.min(w, h) / REFERENCE_SIZE));
  return {
    scale,
    spacing: Math.max(18, GRID_SPACING * scale),
    push: PUSH_RADIUS * scale,
    maxPush: MAX_PUSH_DISTANCE * scale,
    rippleSpeed: RIPPLE_SPEED * scale,
    rippleWidth: RIPPLE_WIDTH * scale,
    ripplePush: RIPPLE_PUSH * scale,
    stroke: 0.6 + 0.4 * scale,
  };
}

interface RepellingGridProps extends Omit<React.ComponentProps<"div">, "color"> {
  /**
   * Content shown over the grid. It fills the grid, so lay it out yourself, for example
   * with flex centring.
   */
  children?: React.ReactNode;
  /**
   * Classes for the wrapper. The grid fills it, so give it a height. Its background shows
   * through the grid.
   */
  className?: string;
  /**
   * Colour of the dots and lines, as any CSS colour, including a theme variable. Pick the
   * colour you would use for text on this background.
   * @default "currentColor"
   */
  color?: string;
  /** Multiplies the opacity of dots, lines and glow. Values from 0.5 to 2 work well. @default 1 */
  brightness?: number;
  /**
   * "user" follows a surrounding MotionConfig, then the visitor's reduce-motion setting.
   * "always" and "never" force the calm or the full version.
   */
  reducedMotion?: ReducedMotion;
}

/**
 * The grid invites rapid clicking (each click is a ripple), which the browser
 * reads as a double or triple click and answers by selecting text. Cancel
 * that, but leave drag-selection and form fields alone.
 */
function preventMultiClickSelect(e: React.MouseEvent) {
  if (e.detail < 2) return;
  const target = e.target as HTMLElement;
  if (target.closest("input, textarea, select, [contenteditable='true']")) return;
  e.preventDefault();
}

let colorProbe: CanvasRenderingContext2D | null | undefined;

/** Any CSS colour the browser understands, as 0-255 channels, by painting one pixel. */
function toRgb(css: string) {
  if (colorProbe === undefined) {
    colorProbe = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  }
  if (!colorProbe || !css) return { r: 255, g: 255, b: 255 };
  colorProbe.clearRect(0, 0, 1, 1);
  colorProbe.fillStyle = "#ffffff";
  colorProbe.fillStyle = css;
  colorProbe.fillRect(0, 0, 1, 1);
  const [r, g, b] = colorProbe.getImageData(0, 0, 1, 1).data;
  return { r, g, b };
}

const RepellingGrid = ({
  children,
  className,
  color = "currentColor",
  brightness = 1.0,
  reducedMotion = "user",
  ref,
  onMouseMove,
  onMouseLeave,
  onMouseDown,
  onClick,
  ...props
}: RepellingGridProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const colorRef = useRef<HTMLSpanElement>(null);
  const dotsRef = useRef<Dot[]>([]);
  const ripplesRef = useRef<Ripple[]>([]);
  const animFrameRef = useRef<number>(0);
  const mouseRef = useRef({ x: -9999, y: -9999, active: false });
  const containerRef = useRef<HTMLDivElement>(null);
  /** Size in CSS pixels, and the metrics derived from it. */
  const sizeRef = useRef<{ w: number; h: number; m: Metrics }>({
    w: 0,
    h: 0,
    m: getMetrics(REFERENCE_SIZE, REFERENCE_SIZE),
  });
  // Reduced motion: dots still part around the pointer, but they move there
  // directly instead of drifting, and clicks send out no ripples.
  const reduce = useShouldReduceMotion(reducedMotion);

  // Brightness multiplier for dot opacity
  const BASE_DOT_OPACITY_MIN = 0.08 * brightness;
  const BASE_DOT_OPACITY_MAX = 0.13 * brightness;
  const PUSH_OPACITY_MULTIPLIER = 0.8 * brightness;
  const RIPPLE_OPACITY_MULTIPLIER = 0.6 * brightness;
  const GLOW_OPACITY_MULTIPLIER = 0.4 * brightness;

  const initDots = useCallback(
    (width: number, height: number, spacing: number) => {
      const dots: Dot[] = [];
      const cols = Math.ceil(width / spacing) + 2;
      const rows = Math.ceil(height / spacing) + 2;
      const offsetX = (width % spacing) / 2;
      const offsetY = (height % spacing) / 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * spacing;
          const y = offsetY + r * spacing;
          dots.push({
            homeX: x,
            homeY: y,
            x,
            y,
            baseOpacity:
              BASE_DOT_OPACITY_MIN +
              Math.random() * (BASE_DOT_OPACITY_MAX - BASE_DOT_OPACITY_MIN),
          });
        }
      }
      dotsRef.current = dots;
    },
    [BASE_DOT_OPACITY_MIN, BASE_DOT_OPACITY_MAX],
  );

  const updateMousePosition = useCallback(
    (clientX: number, clientY: number) => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      mouseRef.current = {
        x: clientX - rect.left,
        y: clientY - rect.top,
        active: true,
      };
    },
    [],
  );

  const handleContainerMouseMove = useCallback(
    (e: React.MouseEvent) => {
      updateMousePosition(e.clientX, e.clientY);
    },
    [updateMousePosition],
  );

  const handleContainerMouseLeave = useCallback(() => {
    mouseRef.current.active = false;
    mouseRef.current.x = -9999;
    mouseRef.current.y = -9999;
  }, []);

  const handleContainerClick = useCallback((e: React.MouseEvent) => {
    const container = containerRef.current;
    if (!container || reduce) return;

    const rect = container.getBoundingClientRect();
    const { w, h, m } = sizeRef.current;
    ripplesRef.current.push({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      radius: 0,
      maxRadius: Math.max(w, h) * 1.5,
      speed: m.rippleSpeed,
      width: m.rippleWidth,
      active: true,
    });
  }, [reduce]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = 1;

    // Size the canvas to its container so the grid can be used as a contained
    // section background, not only full screen. The backing store follows the
    // screen's pixel density; drawing happens in CSS pixels.
    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect?.width ?? window.innerWidth));
      const h = Math.max(1, Math.round(rect?.height ?? window.innerHeight));
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      const m = getMetrics(w, h);
      sizeRef.current = { w, h, m };
      initDots(w, h, m.spacing);
    };

    resize();
    window.addEventListener("resize", resize);
    const observer =
      typeof ResizeObserver !== "undefined" && canvas.parentElement
        ? new ResizeObserver(resize)
        : null;
    if (canvas.parentElement) observer?.observe(canvas.parentElement);

    let last = performance.now();
    let cssColor = "";
    let rgb = { r: 255, g: 255, b: 255 };

    const draw = (now: number) => {
      // Clamp the step so a backgrounded tab doesn't fire a ripple across the
      // whole grid in one frame when it comes back.
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      // color may be a CSS variable or currentColor, so it is read back from a
      // hidden span every frame, and only re-parsed when the theme changed it.
      const css = colorRef.current ? getComputedStyle(colorRef.current).color : "";
      if (css !== cssColor) {
        cssColor = css;
        rgb = toRgb(css);
      }

      const { w: W, h: H, m } = sizeRef.current;
      const mouse = mouseRef.current;
      const mx = mouse.x;
      const my = mouse.y;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Transparent: the wrapper's background shows through.
      ctx.clearRect(0, 0, W, H);

      // --- Update ripples ---
      ripplesRef.current.forEach((ripple) => {
        ripple.radius += ripple.speed * dt;
        if (ripple.radius > ripple.maxRadius) {
          ripple.active = false;
        }
      });
      ripplesRef.current = ripplesRef.current.filter((r) => r.active);

      const dots = dotsRef.current;

      type DotInfo = {
        dot: Dot;
        dist: number;
        drawX: number;
        drawY: number;
        push: number;
        rippleGlow: number;
      };

      const infos: DotInfo[] = dots.map((dot) => {
        const dx = dot.homeX - mx;
        const dy = dot.homeY - my;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let targetX = dot.homeX;
        let targetY = dot.homeY;
        let push = 0;

        if (dist < m.push && dist > 0) {
          push = Math.pow(1 - dist / m.push, 1.5);
          const pushAmount = push * m.maxPush;
          const nx = dx / dist;
          const ny = dy / dist;
          targetX = dot.homeX + nx * pushAmount;
          targetY = dot.homeY + ny * pushAmount;
        }

        let rippleGlow = 0;
        ripplesRef.current.forEach((ripple) => {
          const rdx = dot.homeX - ripple.x;
          const rdy = dot.homeY - ripple.y;
          const rDist = Math.sqrt(rdx * rdx + rdy * rdy);

          const ringDist = Math.abs(rDist - ripple.radius);
          if (ringDist < ripple.width && rDist > 0) {
            const pushForce = Math.pow(1 - ringDist / ripple.width, 2);
            const pushAmount = pushForce * m.ripplePush;
            const nx = rdx / rDist;
            const ny = rdy / rDist;
            targetX += nx * pushAmount;
            targetY += ny * pushAmount;
            rippleGlow = Math.max(
              rippleGlow,
              pushForce * RIPPLE_OPACITY_MULTIPLIER,
            );
          }
        });

        const ease = reduce ? 1 : 0.15;
        dot.x += (targetX - dot.x) * ease;
        dot.y += (targetY - dot.y) * ease;

        return { dot, dist, drawX: dot.x, drawY: dot.y, push, rippleGlow };
      });

      // --- Draw spike lines ---
      if (mouse.active) {
        ctx.lineCap = "round";
        ctx.lineWidth = SPIKE_LINE_WIDTH * m.stroke;

        infos.forEach(({ drawX, drawY, dist }) => {
          if (dist < m.push) {
            const alpha =
              Math.pow(1 - dist / m.push, 1.5) *
              SPIKE_LINE_OPACITY *
              brightness;
            ctx.strokeStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(drawX, drawY);
            ctx.lineTo(mx, my);
            ctx.stroke();
          }
        });
      }

      // --- Draw all dots ---
      infos.forEach(({ dot, drawX, drawY, push, rippleGlow }) => {
        // Combine all opacity factors with brightness multiplier
        const opacity = Math.min(
          1,
          dot.baseOpacity + push * PUSH_OPACITY_MULTIPLIER + rippleGlow,
        );
        const r = (DOT_RADIUS + push * 1.5 + rippleGlow * 1.5) * m.stroke;

        // Soft glow halo with brightness adjustment
        const glowAmount = Math.max(push, rippleGlow);
        if (glowAmount > 0.01) {
          const glowR = r + glowAmount * 12 * m.stroke;
          const glow = ctx.createRadialGradient(
            drawX,
            drawY,
            0,
            drawX,
            drawY,
            glowR,
          );
          glow.addColorStop(
            0,
            `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${glowAmount * GLOW_OPACITY_MULTIPLIER})`,
          );
          glow.addColorStop(1, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0)`);
          ctx.beginPath();
          ctx.arc(drawX, drawY, glowR, 0, Math.PI * 2);
          ctx.fillStyle = glow;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(drawX, drawY, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${opacity})`;
        ctx.fill();
      });

      // --- Cursor center glow with brightness adjustment ---
      if (mouse.active) {
        const bloomR = 30 * m.stroke;
        const bloom = ctx.createRadialGradient(mx, my, 0, mx, my, bloomR);
        bloom.addColorStop(
          0,
          `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${0.15 * brightness})`,
        );
        bloom.addColorStop(1, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0)`);
        ctx.beginPath();
        ctx.arc(mx, my, bloomR, 0, Math.PI * 2);
        ctx.fillStyle = bloom;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(mx, my, 2 * m.stroke, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${Math.min(1, brightness)})`;
        ctx.fill();
      }

      animFrameRef.current = requestAnimationFrame(draw);
    };

    // The loop runs only while the grid can be seen: scrolled away or in a
    // hidden tab it stops drawing, and picks up again where it was.
    const stopWatching = watchVisibility(containerRef.current ?? canvas, (visible) => {
      if (visible && !animFrameRef.current) {
        animFrameRef.current = requestAnimationFrame(draw);
      } else if (!visible && animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = 0;
      }
    });

    return () => {
      stopWatching();
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = 0;
      window.removeEventListener("resize", resize);
      observer?.disconnect();
    };
  }, [
    initDots,
    brightness,
    reduce,
    PUSH_OPACITY_MULTIPLIER,
    RIPPLE_OPACITY_MULTIPLIER,
    GLOW_OPACITY_MULTIPLIER,
  ]);

  return (
    <div
      ref={(node) => {
        containerRef.current = node;
        if (typeof ref === "function") return ref(node);
        if (ref) ref.current = node;
      }}
      className={cn("relative w-full overflow-hidden", className)}
      onMouseMove={(e) => {
        handleContainerMouseMove(e);
        onMouseMove?.(e);
      }}
      onMouseLeave={(e) => {
        handleContainerMouseLeave();
        onMouseLeave?.(e);
      }}
      onMouseDown={(e) => {
        preventMultiClickSelect(e);
        onMouseDown?.(e);
      }}
      onClick={(e) => {
        handleContainerClick(e);
        onClick?.(e);
      }}
      {...props}
    >
      {/* Resolves color, which may be a variable or currentColor, for the canvas. */}
      <span ref={colorRef} hidden style={{ color }} />
      <canvas
        aria-hidden="true"
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ display: "block" }}
      />
      {children && (
        <div className="relative z-10 w-full h-full overflow-y-auto pointer-events-auto">
          {children}
        </div>
      )}
    </div>
  );
};

export default RepellingGrid;
