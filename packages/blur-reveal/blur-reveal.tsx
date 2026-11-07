"use client";
import { useContext, useSyncExternalStore } from "react";
import { MotionConfigContext, AnimatePresence, motion } from "motion/react";
import type React from "react";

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

export interface BlurRevealProps
  extends Omit<
    React.HTMLAttributes<HTMLElement>,
    "children" | "style" | "onAnimationStart" | "onAnimationEnd" | "onDrag" | "onDragStart" | "onDragEnd"
  > {
  /** The text to reveal. Plain text only: it is split into letters. */
  children: string;
  /** Classes for the text element. */
  className?: string;
  /** Seconds to wait before the first letter appears. */
  delay?: number;
  /** Seconds between one letter starting and the next. @default 0.02 */
  stagger?: number;
  /** Seconds each letter takes to sharpen and rise. @default 0.6 */
  duration?: number;
  /** Show the text. Set to false to blur it back out, and to true again to replay the reveal. */
  trigger?: boolean;
  /** Called when the last letter has finished. */
  onAnimationComplete?: () => void;
  /** Called when the reveal begins. */
  onAnimationStart?: () => void;
  /** The element to render, such as "h1" or "span". */
  as?: keyof React.JSX.IntrinsicElements;
  /** Inline styles for the text element. */
  style?: React.CSSProperties;
  /** Wait until the text scrolls into view before revealing it. */
  inView?: boolean;
  /**
   * With inView, reveal only the first time. Set to false to replay each time it comes back
   * into view.
   */
  once?: boolean;
  /** Extra space after each letter, as a CSS length or a number of pixels. */
  letterSpacing?: string | number;
  /**
   * "user" follows a surrounding MotionConfig, then the visitor's reduce-motion setting.
   * "always" and "never" force the calm or the full version.
   */
  reducedMotion?: ReducedMotion;
  /** Ref to the text element. */
  ref?: React.Ref<HTMLElement>;
}

const BlurReveal = ({
  children,
  className,
  delay = 0,
  stagger: letterStagger = 0.02,
  duration = 0.6,
  trigger = true,
  onAnimationComplete,
  onAnimationStart,
  as = "p",
  style,
  inView = false,
  once = true,
  letterSpacing,
  reducedMotion = "user",
  ref,
  ...props
}: BlurRevealProps) => {
  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div;

  // Reduced motion fades the whole line in at once: no blur, no rise, no stagger.
  const reduce = useShouldReduceMotion(reducedMotion);
  const stagger = reduce ? 0 : letterStagger;
  const baseDuration = duration;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
    exit: {
      transition: {
        staggerChildren: stagger,
        staggerDirection: -1,
      },
    },
  };

  const itemVariants = reduce
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: baseDuration } },
        exit: { opacity: 0 },
      }
    : {
        hidden: { opacity: 0, filter: "blur(12px)", y: 10 },
        visible: {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          transition: {
            duration: baseDuration,
          },
        },
        exit: { opacity: 0, filter: "blur(12px)", y: 10 },
      };

  return (
    <AnimatePresence mode="popLayout">
      {trigger && (
        <MotionTag
          {...props}
          ref={ref as React.Ref<HTMLDivElement>}
          initial="hidden"
          whileInView={inView ? "visible" : undefined}
          animate={inView ? undefined : "visible"}
          exit="exit"
          variants={containerVariants}
          viewport={{ once }}
          className={className}
          onAnimationComplete={onAnimationComplete}
          onAnimationStart={onAnimationStart}
          style={style}
        >
          <span className="sr-only">{children}</span>
          {children &&
            children.split(" ").map((word, wordIndex, wordsArray) => (
              <span
                key={`word-${wordIndex}`}
                className="inline-block whitespace-nowrap"
                aria-hidden="true"
              >
                {word.split("").map((char, charIndex) => (
                  <motion.span
                    key={`char-${wordIndex}-${charIndex}`}
                    variants={itemVariants}
                    className="inline-block"
                    style={
                      letterSpacing ? { marginRight: letterSpacing } : undefined
                    }
                  >
                    {char}
                  </motion.span>
                ))}
                {wordIndex < wordsArray.length - 1 && (
                  <motion.span
                    key={`space-${wordIndex}`}
                    variants={itemVariants}
                    className="inline-block"
                  >
                    &nbsp;
                  </motion.span>
                )}
              </span>
            ))}
        </MotionTag>
      )}
    </AnimatePresence>
  );
};
export default BlurReveal;
