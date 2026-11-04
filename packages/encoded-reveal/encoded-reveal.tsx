"use client";

import { useEffect, useRef, useState, useContext, useSyncExternalStore } from "react";
import { MotionConfigContext, useInView } from "motion/react";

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

interface EncodedRevealProps {
  children: string;
  speed?: number;
  delay?: number;
  className?: string;
  inView?: boolean;
  once?: boolean;
  /** Reduced-motion behaviour; see ReducedMotion. @default "user" */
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

export const EncodedReveal = ({
  children,
  speed = 20,
  delay = 0,
  className = "",
  inView = false,
  once = true,
  reducedMotion = "user",
}: EncodedRevealProps) => {
  const containerRef = useRef<HTMLSpanElement>(null);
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

    const start = window.setTimeout(() => {
      interval = window.setInterval(tick, speed);
    }, Math.max(0, delay) * 1000);

    return () => {
      window.clearTimeout(start);
      window.clearInterval(interval);
    };
  }, [text, speed, delay, shouldAnimate, reduce]);

  const display = reduce ? text : (frame ?? " ".repeat(text.length));

  return (
    <span
      ref={containerRef}
      className={`h-4.5 leading-5 inline-flex font-mono font-medium ${className}`}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  );
};

export default EncodedReveal;
