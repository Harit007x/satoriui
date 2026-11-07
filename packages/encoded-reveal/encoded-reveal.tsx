"use client";

import { useEffect, useRef, useState, useContext, useSyncExternalStore } from "react";
import { MotionConfigContext, useInView } from "motion/react";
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

interface EncodedRevealProps extends Omit<React.ComponentProps<"span">, "children"> {
  /** The text to decode. Plain text only. */
  children: string;
  /**
   * Seconds the whole scramble takes, whatever the length of the text. Very long text can
   * take a little longer: the scramble never runs faster than one frame per screen refresh.
   * @default 1
   */
  duration?: number;
  /** Seconds to wait before decoding starts. */
  delay?: number;
  /** Classes for the text element. */
  className?: string;
  /** Wait until the text scrolls into view before decoding it. */
  inView?: boolean;
  /** With inView, decode only the first time it comes into view. */
  once?: boolean;
  /**
   * "user" follows a surrounding MotionConfig, then the visitor's reduce-motion setting.
   * "always" and "never" force the calm or the full version.
   */
  reducedMotion?: ReducedMotion;
}

const RANDOM_CHARS = "_!X$0-+*#";

function getRandomChar(prevChar?: string): string {
  let char: string;
  do {
    char = RANDOM_CHARS[Math.floor(Math.random() * RANDOM_CHARS.length)];
  } while (char === prevChar);
  return char;
}

const EncodedReveal = ({
  children,
  duration = 1,
  delay = 0,
  className,
  inView = false,
  once = true,
  reducedMotion = "user",
  ref,
  ...props
}: EncodedRevealProps) => {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(containerRef, { once, margin: "-100px" });
  const shouldAnimate = inView ? isInView : true;
  // Reduced motion skips the scramble and shows the text as it is.
  const reduce = useShouldReduceMotion(reducedMotion);
  const text = children ?? "";
  // null until the first frame, which holds the text's width with blanks.
  const [frame, setFrame] = useState<string | null>(null);

  useEffect(() => {
    if (reduce || !shouldAnimate) return;

    const length = text.length;
    let phase: 1 | 2 = 1;
    let step = 0;
    let interval: number | undefined;

    const tick = () => {
      const chars: string[] = [];
      if (phase === 1) {
        // Phase 1: a growing run of random characters fills the width.
        const shown = Math.min(step + 1, length);
        for (let i = 0; i < shown; i++) chars.push(getRandomChar(chars[i - 1]));
        for (let i = shown; i < length; i++) chars.push(" ");
        setFrame(chars.join(""));
        if (step < length * 2 - 1) step++;
        else {
          phase = 2;
          step = 0;
        }
        return;
      }

      // Phase 2: the real text locks in left to right behind a cursor.
      const revealed = Math.floor(step / 2);
      for (let i = 0; i < revealed && i < length; i++) chars.push(text[i]);
      if (revealed < length) chars.push(step % 2 === 0 ? "_" : getRandomChar());
      for (let i = chars.length; i < length; i++) chars.push(getRandomChar());
      if (step < length * 2 - 1) {
        setFrame(chars.join(""));
        step++;
      } else {
        setFrame(text);
        window.clearInterval(interval);
      }
    };

    // Both phases take length * 2 frames, so the whole scramble is length * 4.
    const frameMs = Math.max(16, (Math.max(0, duration) * 1000) / Math.max(1, length * 4));
    const start = window.setTimeout(() => {
      interval = window.setInterval(tick, frameMs);
    }, Math.max(0, delay) * 1000);

    return () => {
      window.clearTimeout(start);
      window.clearInterval(interval);
    };
  }, [text, duration, delay, shouldAnimate, reduce]);

  const display = reduce ? text : (frame ?? " ".repeat(text.length));

  return (
    <span
      ref={(node) => {
        containerRef.current = node;
        if (typeof ref === "function") return ref(node);
        if (ref) ref.current = node;
      }}
      // whitespace-pre holds the width steady: every frame is as long as the
      // text, and the font is monospaced. Size and line height come from the
      // surrounding text, so it works at any size.
      className={cn("inline-flex whitespace-pre font-mono font-medium", className)}
      {...props}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  );
};

export default EncodedReveal;
