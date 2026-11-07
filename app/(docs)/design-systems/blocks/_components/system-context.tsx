"use client";

import {
  createContext,
  useContext,
  useId,
  useState,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import { MotionConfig, motion } from "motion/react";
import { cn } from "@/lib/utils";

export type SystemOption = {
  slug: string;
  title: string;
  scopeClass: string;
  /** Two swatches for the switcher: the action colour and the emphasis. */
  swatch: [string, string];
};

type Ctx = {
  systems: SystemOption[];
  current: SystemOption;
  setSlug: (slug: string) => void;
};

const SystemContext = createContext<Ctx | null>(null);

/**
 * Holds the design system every block preview renders in. It lives in the
 * blocks layout, so the choice survives moving between block pages: pick
 * Skita once and every block you open is a Skita screen.
 */
export function BlockSystemProvider({
  systems,
  children,
}: {
  systems: SystemOption[];
  children: ReactNode;
}) {
  const [slug, setSlugState] = useState(systems[0]?.slug ?? "");
  const current = systems.find((s) => s.slug === slug) ?? systems[0];

  // Every preview on the page changes system at once, so the change is played
  // as one crossfade of the page: the new look fades in over the old one
  // instead of every block snapping. See html.system-switching in globals.css.
  const setSlug = (next: string) => {
    if (next === slug) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!document.startViewTransition || reduce) {
      setSlugState(next);
      return;
    }
    const root = document.documentElement;
    root.classList.add("system-switching");
    const transition = document.startViewTransition(() =>
      flushSync(() => setSlugState(next)),
    );
    transition.finished.finally(() =>
      root.classList.remove("system-switching"),
    );
  };

  return (
    <SystemContext.Provider value={{ systems, current, setSlug }}>
      {children}
    </SystemContext.Provider>
  );
}

export function useBlockSystem() {
  const ctx = useContext(SystemContext);
  if (!ctx)
    throw new Error("useBlockSystem must be used inside BlockSystemProvider");
  return ctx;
}

/** A segmented switch between the design systems. The selected pill slides to the new choice. */
export function SystemSwitcher({ className }: { className?: string }) {
  const { systems, current, setSlug } = useBlockSystem();
  // Scopes the pill's layoutId, in case two switchers are on one page.
  const pillId = useId();
  return (
    <MotionConfig reducedMotion="user">
      <div
        role="radiogroup"
        aria-label="Design system"
        className={cn(
          "inline-flex items-center gap-0.5 rounded-lg bg-muted p-0.5",
          className,
        )}
      >
        {systems.map((s) => {
          const active = s.slug === current.slug;
          return (
            <button
              key={s.slug}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setSlug(s.slug)}
              className={cn(
                "relative inline-flex h-7 items-center gap-2 rounded-md px-2.5 text-xs font-medium transition-colors duration-200",
                active
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {active && (
                <motion.span
                  aria-hidden
                  layoutId={`system-pill-${pillId}`}
                  className="absolute inset-0 rounded-md bg-background shadow-sm"
                  transition={{
                    type: "spring",
                    stiffness: 600,
                    damping: 42,
                    mass: 0.6,
                  }}
                />
              )}
              <span
                aria-hidden
                className="relative flex overflow-hidden rounded-[3px] border border-foreground/15"
              >
                <span
                  className="block size-2.5"
                  style={{ backgroundColor: s.swatch[0] }}
                />
                <span
                  className="block size-2.5"
                  style={{ backgroundColor: s.swatch[1] }}
                />
              </span>
              <span className="relative">{s.title}</span>
            </button>
          );
        })}
      </div>
    </MotionConfig>
  );
}
