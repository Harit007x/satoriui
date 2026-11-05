"use client";

import { MotionConfigContext } from "motion/react";
import { useEffect, useRef, useCallback, useSyncExternalStore, ReactNode, useContext, type MouseEvent as ReactMouseEvent } from "react";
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

// ─── Types ────────────────────────────────────────────────────────────────────

interface Point {
  x: number;
  y: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  born: number;
}

// ─── Constants ────────────────────────────────────────────────────────────────

// Sizes are tuned for a full-screen background. Smaller containers scale them
// down (see getMetrics) so a card shows the same grid, not a zoomed-in corner.
const CELL_SIZE = 55;
const INFLUENCE_RADIUS = 260;
const MAX_WARP = 24;
const DOT_SPACING = 28;
const RIPPLE_SPEED = 400; // px per second
const RIPPLE_WIDTH = 55;
const LERP_SPEED = 0.08;

const LINE_BASE   = { r: 255, g: 255, b: 255, a: 0.13 };
const NODE_BASE_RADIUS   = 1.8;
const NODE_ACTIVE_RADIUS = 3.2;

/** Containers at least this tall (or wide) get the full-size grid. */
const REFERENCE_SIZE = 720;
const MIN_SCALE = 0.45;

interface Metrics {
  scale: number;
  cell: number;
  influence: number;
  warp: number;
  dotSpacing: number;
  rippleSpeed: number;
  rippleWidth: number;
  /** Node and glow sizes shrink more gently than distances. */
  nodeScale: number;
}

function getMetrics(w: number, h: number): Metrics {
  const scale = Math.min(1, Math.max(MIN_SCALE, Math.min(w, h) / REFERENCE_SIZE));
  return {
    scale,
    cell: CELL_SIZE * scale,
    influence: INFLUENCE_RADIUS * scale,
    warp: MAX_WARP * scale,
    dotSpacing: Math.max(14, DOT_SPACING * scale),
    rippleSpeed: RIPPLE_SPEED * scale,
    rippleWidth: RIPPLE_WIDTH * scale,
    nodeScale: 0.6 + 0.4 * scale,
  };
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function lerpN(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function lerpColor(
  base: { r: number; g: number; b: number; a: number },
  active: { r: number; g: number; b: number; a: number },
  t: number
): string {
  const r = Math.round(lerpN(base.r, active.r, t));
  const g = Math.round(lerpN(base.g, active.g, t));
  const b = Math.round(lerpN(base.b, active.b, t));
  const a = lerpN(base.a, active.a, t);
  return `rgba(${r},${g},${b},${a.toFixed(3)})`;
}

/**
 * The grid invites rapid clicking (each click is a ripple), which the browser
 * reads as a double or triple click and answers by selecting text. Cancel
 * that, but leave drag-selection and form fields alone.
 */
function preventMultiClickSelect(e: ReactMouseEvent) {
  if (e.detail < 2) return;
  const target = e.target as HTMLElement;
  if (target.closest("input, textarea, select, [contenteditable='true']")) return;
  e.preventDefault();
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function KineticGrid({
  children,
  className,
  globalColor = "default",
  colorScheme = "dark",
  reducedMotion = "user",
}: {
  children?: ReactNode;
  className?: string;
  globalColor?: "default" | "monochrome";
  /**
   * "dark" draws its own near-black field. "light" draws soft slate lines on
   * a transparent canvas, so it sits on a light page, and the hover glow
   * tints rather than darkens. @default "dark"
   */
  colorScheme?: "dark" | "light";
  /** Reduced-motion behaviour; see ReducedMotion. @default "user" */
  reducedMotion?: ReducedMotion;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef   = useRef<HTMLDivElement>(null);

  const mouseRef       = useRef<Point>({ x: -9999, y: -9999 });
  const targetMouseRef = useRef<Point>({ x: -9999, y: -9999 });
  const ripplesRef     = useRef<Ripple[]>([]);
  const rafRef         = useRef<number>(0);
  const sizeRef        = useRef<{ w: number; h: number }>({ w: 0, h: 0 });
  const dprRef         = useRef(1);
  const slotRef        = useRef<HTMLDivElement>(null);
  // Reduced motion: the grid still bends under the pointer, but it tracks it
  // directly instead of easing after it, and clicks send out no ripples.
  const reduce = useShouldReduceMotion(reducedMotion);

  // ── Warp ────────────────────────────────────────────────────────────────────

  const getWarpedPoint = useCallback(
    (
      gx: number,
      gy: number,
      col: number,
      row: number,
      mouse: Point,
      ripples: Ripple[],
      cols: number,
      rows: number,
      m: Metrics
    ): { pt: Point; proximity: number } => {
      // Edge pin — smoothly locks boundary rows/cols in place
      const edgeMargin = 1.5;
      const colPin = Math.min(col / edgeMargin, (cols - 1 - col) / edgeMargin, 1);
      const rowPin = Math.min(row / edgeMargin, (rows - 1 - row) / edgeMargin, 1);
      const pinFactor = colPin * colPin * rowPin * rowPin;

      const dx   = gx - mouse.x;
      const dy   = gy - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      const proximity = Math.max(0, 1 - dist / m.influence) * pinFactor;

      // Ripple displacement
      let rx = 0, ry = 0;
      for (const r of ripples) {
        const rdx   = gx - r.x;
        const rdy   = gy - r.y;
        const rdist = Math.sqrt(rdx * rdx + rdy * rdy);
        const waveWidth = m.rippleWidth;
        const diff = rdist - r.radius;
        if (Math.abs(diff) < waveWidth) {
          const strength = (1 - Math.abs(diff) / waveWidth) * r.opacity * 18 * m.scale * pinFactor;
          const angle    = Math.atan2(rdy, rdx);
          const sign     = diff < 0 ? -1 : 1;
          rx += Math.cos(angle) * strength * sign * -1;
          ry += Math.sin(angle) * strength * sign * -1;
        }
      }

      // Cursor warp with bell falloff
      if (dist < m.influence && dist > 0 && pinFactor > 0) {
        const t     = dist / m.influence;
        const eased = t < 0.01 ? 0 : (1 - t) * (1 - t) * Math.min(1, dist / (60 * m.scale));
        const warpAmt = eased * m.warp * pinFactor;
        const angle   = Math.atan2(dy, dx);
        return {
          pt: {
            x: gx - Math.cos(angle) * warpAmt + rx,
            y: gy - Math.sin(angle) * warpAmt + ry,
          },
          proximity,
        };
      }

      return { pt: { x: gx + rx, y: gy + ry }, proximity };
    },
    []
  );

  // ── Draw ────────────────────────────────────────────────────────────────────

  const draw = useCallback(
    (now: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const { w: W, h: H } = sizeRef.current;
      const mouse   = mouseRef.current;
      const ripples = ripplesRef.current;

      // `bg: null` leaves the canvas transparent.
      const theme =
        colorScheme === "light"
          ? {
              default: {
                bg: null,
                dot: "rgba(15,23,42,0.07)",
                lineBase: { r: 15, g: 23, b: 42, a: 0.075 },
                nodeBase: { r: 15, g: 23, b: 42, a: 0.16 },
                lineActive: { r: 59, g: 130, b: 246, a: 0.8 },
                nodeActive: { r: 37, g: 99, b: 235, a: 1.0 },
                glow: "96,165,250",
                ripple: "59,130,246",
              },
              monochrome: {
                bg: null,
                dot: "rgba(0,0,0,0.07)",
                lineBase: { r: 0, g: 0, b: 0, a: 0.075 },
                nodeBase: { r: 0, g: 0, b: 0, a: 0.16 },
                lineActive: { r: 0, g: 0, b: 0, a: 0.75 },
                nodeActive: { r: 0, g: 0, b: 0, a: 0.9 },
                glow: "0,0,0",
                ripple: "0,0,0",
              },
            }[globalColor ?? "default"]
          : {
              default: {
                bg: "#161618",
                dot: "rgba(255,255,255,0.05)",
                lineBase: LINE_BASE,
                nodeBase: { r: 255, g: 255, b: 255, a: 0.2 },
                lineActive: { r: 74, g: 158, b: 255, a: 0.9 },
                nodeActive: { r: 74, g: 158, b: 255, a: 1.0 },
                glow: "74,158,255",
                ripple: "100,180,255",
              },
              monochrome: {
                bg: "#000000",
                dot: "rgba(255,255,255,0.05)",
                lineBase: LINE_BASE,
                nodeBase: { r: 255, g: 255, b: 255, a: 0.2 },
                lineActive: { r: 255, g: 255, b: 255, a: 0.9 },
                nodeActive: { r: 255, g: 255, b: 255, a: 1.0 },
                glow: "255,255,255",
                ripple: "255,255,255",
              },
            }[globalColor ?? "default"];

      const m = getMetrics(W, H);

      // Draw in CSS pixels; the backing store is scaled for sharp lines.
      ctx.setTransform(dprRef.current, 0, 0, dprRef.current, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // Background
      if (theme.bg) {
        ctx.fillStyle = theme.bg;
        ctx.fillRect(0, 0, W, H);
      }

      // Static background dot texture
      ctx.fillStyle = theme.dot;
      for (let x = m.dotSpacing / 2; x < W; x += m.dotSpacing) {
        for (let y = m.dotSpacing / 2; y < H; y += m.dotSpacing) {
          ctx.beginPath();
          ctx.arc(x, y, 0.7, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Update ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r   = ripples[i];
        const age = (now - r.born) / 1000;
        // FIX: Ensure radius is never negative
        r.radius = Math.max(0, age * m.rippleSpeed);
        r.opacity = Math.max(0, 1 - age * 1.2);
        if (r.opacity <= 0) ripples.splice(i, 1);
      }

      // ── Build warped grid ─────────────────────────────────────────────────
      const cols = Math.max(2, Math.ceil(W / m.cell)) + 1;
      const rows = Math.max(2, Math.ceil(H / m.cell)) + 1;
      const cellW = W / (cols - 1);
      const cellH = H / (rows - 1);
      
      const pts: Point[][]   = [];
      const prox: number[][] = [];

      for (let row = 0; row < rows; row++) {
        pts[row]  = [];
        prox[row] = [];
        for (let col = 0; col < cols; col++) {
          const { pt, proximity } = getWarpedPoint(
            col * cellW, row * cellH, col, row, mouse, ripples, cols, rows, m
          );
          pts[row][col]  = pt;
          prox[row][col] = proximity;
        }
      }

      // ── Grid lines ────────────────────────────────────────────────────────
      const drawSeg = (p1: Point, p2: Point, pr1: number, pr2: number) => {
        const avg = (pr1 + pr2) / 2;
        const t   = avg * avg * (3 - 2 * avg); // smoothstep
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = lerpColor(theme.lineBase, theme.lineActive, t);
        ctx.lineWidth   = lerpN(0.8, 1.5, t);
        ctx.stroke();
      };

      ctx.lineCap = "butt";

      for (let row = 0; row < rows; row++)
        for (let col = 0; col < cols - 1; col++)
          drawSeg(pts[row][col], pts[row][col + 1], prox[row][col], prox[row][col + 1]);

      for (let col = 0; col < cols; col++)
        for (let row = 0; row < rows - 1; row++)
          drawSeg(pts[row][col], pts[row + 1][col], prox[row][col], prox[row + 1][col]);

      // ── Intersection nodes ────────────────────────────────────────────────
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const p  = pts[row][col];
          const pr = prox[row][col];
          const t  = pr * pr * (3 - 2 * pr); // smoothstep
          const r  = lerpN(NODE_BASE_RADIUS, NODE_ACTIVE_RADIUS, t) * m.nodeScale;

          // Outer glow ring for active nodes
          if (t > 0.3) {
            const glowR = r + lerpN(0, 6, (t - 0.3) / 0.7) * m.nodeScale;
            const grd = ctx.createRadialGradient(p.x, p.y, r * 0.5, p.x, p.y, glowR);
            grd.addColorStop(0, `rgba(${theme.glow},${(t * 0.30).toFixed(3)})`);
            grd.addColorStop(1, `rgba(${theme.glow},0)`);
            ctx.beginPath();
            ctx.arc(p.x, p.y, glowR, 0, Math.PI * 2);
            ctx.fillStyle = grd;
            ctx.fill();
          }

          // Node fill
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fillStyle = lerpColor(theme.nodeBase, theme.nodeActive, t);
          ctx.fill();
        }
      }

      // ── Ripple rings ──────────────────────────────────────────────────────
      for (const r of ripples) {
        // FIX: Ensure radius is positive before drawing arc
        const safeRadius = Math.max(0, r.radius);
        ctx.beginPath();
        ctx.arc(r.x, r.y, safeRadius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${theme.ripple},${(r.opacity * 0.28).toFixed(3)})`;
        ctx.lineWidth   = 1.5;
        ctx.stroke();
      }
    },
    [getWarpedPoint, globalColor, colorScheme]
  );

  // ── Setup + animation loop ──────────────────────────────────────────────────

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap   = wrapRef.current;
    if (!canvas || !wrap) return;

    function animate(now: number) {
      const m = mouseRef.current;
      const t = targetMouseRef.current;

      const speed = reduce ? 1 : LERP_SPEED;
      m.x = lerpN(m.x, t.x, speed);
      m.y = lerpN(m.y, t.y, speed);

      draw(now);
      rafRef.current = requestAnimationFrame(animate);
    }

    // A wrapper taller than the screen (a page background) gets a canvas one
    // screen tall that sticks to the viewport while the wrapper scrolls. A
    // shorter one (a hero, a card) gets a canvas exactly its size, pinned to
    // it, so the grid never slides around inside the box.
    const setSize = () => {
      const rect = wrap.getBoundingClientRect();
      const tall = rect.height > window.innerHeight;
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(tall ? window.innerHeight : rect.height));
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      if (slotRef.current) slotRef.current.style.position = tall ? "sticky" : "absolute";
      canvas.width  = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width  = `${w}px`;
      canvas.style.height = `${h}px`;
      sizeRef.current = { w, h };
      dprRef.current = dpr;
    };

    setSize();
    window.addEventListener("resize", setSize);
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(setSize) : null;
    observer?.observe(wrap);

    // Pointer coordinates are converted to canvas space so the grid works as a
    // contained section background as well as a full-page one.
    const toLocal = (e: MouseEvent): Point => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    const onMouseMove = (e: MouseEvent) => {
      targetMouseRef.current = toLocal(e);
    };

    const onClick = (e: MouseEvent) => {
      if (reduce) return;
      const { x, y } = toLocal(e);
      // Only clicks on the grid itself, not anywhere else on the page.
      const { w, h } = sizeRef.current;
      if (x < 0 || y < 0 || x > w || y > h) return;
      ripplesRef.current.push({
        x, y,
        radius: 0, opacity: 1,
        born: performance.now(),
      });
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("click", onClick);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", setSize);
      observer?.disconnect();
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("click", onClick);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [draw, reduce]);

  // ── Render ──────────────────────────────────────────────────────────────────

  return (
    <div
      ref={wrapRef}
      onMouseDown={preventMultiClickSelect}
      className={cn(
        "relative w-full min-h-screen overflow-clip",
        colorScheme === "light"
          ? "bg-white"
          : globalColor === "monochrome" ? "bg-[#000000]" : "bg-[#161618]",
        className
      )}
    >
      {/* Zero-height slot: sticky (pinned to the viewport) when the wrapper is
          taller than the screen, absolute (pinned to the wrapper) otherwise;
          setSize decides. overflow-clip (not hidden) keeps sticky working. */}
      <div ref={slotRef} className="sticky inset-x-0 top-0 z-0 h-0 pointer-events-none">
        <canvas ref={canvasRef} aria-hidden="true" className="block" />
      </div>

      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  );
}