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

export interface BlurRevealProps {
  children: string;
  className?: string;
  delay?: number;
  speedReveal?: number;
  speedSegment?: number;
  trigger?: boolean;
  onAnimationComplete?: () => void;
  onAnimationStart?: () => void;
  as?: keyof React.JSX.IntrinsicElements;
  style?: React.CSSProperties;
  inView?: boolean;
  once?: boolean;
  letterSpacing?: string | number;
  /** Reduced-motion behaviour; see ReducedMotion. @default "user" */
  reducedMotion?: ReducedMotion;
}

const BlurReveal = ({
  children,
  className,
  delay = 0,
  speedReveal = 1.5,
  speedSegment = 0.5,
  trigger = true,
  onAnimationComplete,
  onAnimationStart,
  as = "p",
  style,
  inView = false,
  once = true,
  letterSpacing,
  reducedMotion = "user",
}: BlurRevealProps) => {
  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div;

  // Reduced motion fades the whole line in at once: no blur, no rise, no stagger.
  const reduce = useShouldReduceMotion(reducedMotion);
  const stagger = reduce ? 0 : 0.03 / speedReveal;
  const baseDuration = 0.3 / speedSegment;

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
