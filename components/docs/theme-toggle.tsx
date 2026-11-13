"use client";

import { useSyncExternalStore, type MouseEvent } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { centreOf, switchTheme } from "@/lib/switch-theme";
import { cn } from "@/lib/utils";

const noop = () => () => {};

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  // True only after hydration, so server and first client render agree.
  const mounted = useSyncExternalStore(noop, () => true, () => false);

  const isDark = mounted && resolvedTheme === "dark";

  // The new theme grows out of the button's centre, for a keyboard press too.
  const toggle = (event: MouseEvent<HTMLButtonElement>) =>
    switchTheme(isDark ? "light" : "dark", setTheme, centreOf(event.currentTarget));

  return (
    <MotionConfig reducedMotion="user">
      <button
        type="button"
        onClick={toggle}
        aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
        aria-keyshortcuts="d"
        title={isDark ? "Light theme (D)" : "Dark theme (D)"}
        className={cn(
          "relative inline-flex size-8 items-center justify-center overflow-hidden rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
          className,
        )}
      >
        {/* The icons trade places with a quarter turn. */}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={isDark ? "sun" : "moon"}
            className="inline-flex"
            initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          >
            {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </motion.span>
        </AnimatePresence>
      </button>
    </MotionConfig>
  );
}
