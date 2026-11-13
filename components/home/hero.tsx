"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useTheme } from "next-themes";
import KineticGrid from "@/packages/kinetic-grid/kinetic-grid";
import KeyboardUI from "@/packages/keyboard/keyboard";
import FlipClock from "@/packages/flip-clock/flip-clock";
import { CopyButton } from "@/components/docs/copy-button";
import { flattenComponentsNav } from "@/utils/constants";
import { cn } from "@/lib/utils";

const FluidShader = dynamic(() => import("@/packages/fluid-shader/fluid-shader"), { ssr: false });

type Tab = { name: string; node: ReactNode; dark?: boolean };

const TABS: Tab[] = [
  { name: "keyboard", node: <KeyboardUI keyAnimationToggle animatedString="SATORI UI" /> },
  { name: "flip-clock", node: <FlipClock size="lg" /> },
  { name: "fluid-shader", node: <FluidShader className="h-full w-full" />, dark: true },
];

const docsPath = new Map(flattenComponentsNav().map((item) => [item.name, item.path]));

const rise = {
  hidden: { opacity: 0, y: 14, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)" },
};

const EASE = [0.2, 0, 0.2, 1] as const;

const subscribeNever = () => () => {};

// Spelled out as a number word up to ten, so the badge reads naturally.
const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

/**
 * Two parts with no visible edges anywhere. The message sits on the Kinetic
 * Grid, which is masked so it dissolves into the page on every side, so
 * scrolling never reveals the end of a box. The live window follows, rising
 * out of the faded grid.
 */
export function Hero({ componentCount, systemCount }: { componentCount: number; systemCount: number }) {
  const word = NUMBER_WORDS[systemCount] ?? String(systemCount);
  const systems = word.charAt(0).toUpperCase() + word.slice(1);
  // The server can't know the visitor's theme, so the grid renders only after
  // mount (keeping hydration identical) and then in the right scheme, so
  // light mode never flashes the dark field.
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribeNever, () => true, () => false);

  return (
    <MotionConfig reducedMotion="user">
      {/* Pulled up under the transparent header so the grid runs beneath it. */}
      <section className="relative isolate -mt-16">
        {/* Grid layer. At most one screen tall, so the grid stays pinned to
            the hero instead of switching to its sticky full-page mode, and
            masked so it dissolves into the page on every side. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[min(780px,100svh)]"
          style={{
            maskImage: "radial-gradient(ellipse 72% 78% at 50% 32%, black 38%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 72% 78% at 50% 32%, black 38%, transparent 100%)",
          }}
        >
          {/* Not keyed by theme: a theme switch just redraws the canvas in
              the new colors instead of tearing it down and fading it back. */}
          {mounted && resolvedTheme && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="h-full"
            >
              <KineticGrid
                colorScheme={resolvedTheme === "light" ? "light" : "dark"}
                className="h-full min-h-0 bg-transparent"
              />
            </motion.div>
          )}
        </div>

        <motion.div
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.08, delayChildren: 0.05 }}
          className="flex flex-col items-center px-5 pt-36 text-center sm:pt-44"
        >
          <motion.div variants={rise} transition={{ duration: 0.6, ease: EASE }}>
            <Link
              href="/design-systems"
              className="group inline-flex items-center gap-2 rounded-full border bg-background/70 py-1 pl-1 pr-3 text-[13px] text-muted-foreground shadow-sm backdrop-blur-md transition-colors hover:border-foreground/20 hover:text-foreground"
            >
              <span className="rounded-full bg-foreground px-2 py-0.5 text-[11px] font-semibold text-background">New</span>
              {systems} complete design systems
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>

          <motion.h1
            variants={rise}
            transition={{ duration: 0.7, ease: EASE }}
            className="mt-7 text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.035em] text-foreground sm:text-6xl lg:text-7xl"
          >
            Components that
            <br />
            <span
              className="bg-gradient-to-r from-[#2f6fe0] via-[#5b55d9] to-[#8a4fd0] bg-clip-text pr-2 font-normal italic text-transparent dark:from-[#9ecbff] dark:via-white dark:to-[#b8b4ff]"
              style={{ fontFamily: "var(--font-instrument-serif)" }}
            >
              feel alive.
            </span>
          </motion.h1>

          <motion.p
            variants={rise}
            transition={{ duration: 0.7, ease: EASE }}
            className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:text-base"
          >
            Animated React components and complete design systems, installed through the shadcn
            CLI. You own every line; Motion and Tailwind do the rest.
          </motion.p>

          <motion.div
            variants={rise}
            transition={{ duration: 0.7, ease: EASE }}
            className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
          >
            <Link
              href="/components"
              className="group inline-flex h-10 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background shadow-[0_8px_30px_-8px_rgba(74,130,255,0.55)] transition-colors hover:bg-foreground/85"
            >
              Browse components
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="#gallery"
              className="inline-flex h-10 items-center gap-2 rounded-full border bg-background/70 px-5 text-sm font-medium text-foreground backdrop-blur-md transition-colors hover:border-foreground/20 hover:bg-accent"
            >
              See them live
            </Link>
          </motion.div>

          <motion.p
            variants={rise}
            transition={{ duration: 0.7, ease: EASE }}
            className="mt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground"
          >
            {componentCount} components · {systemCount} design systems · MCP server · MIT
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
          className="relative z-10 mx-auto mt-16 max-w-5xl px-3 pb-6 sm:mt-20 sm:px-6"
        >
          <ShowcaseWindow />
        </motion.div>
      </section>
    </MotionConfig>
  );
}

/** A small app window: one tab per signature component, running live. */
function ShowcaseWindow() {
  const [active, setActive] = useState(TABS[0]);
  const command = `npx shadcn@latest add @satoriui/${active.name}`;

  return (
    <div className="overflow-hidden rounded-2xl border bg-card shadow-[0_30px_80px_-20px_rgba(0,0,0,0.35)] ring-1 ring-black/[0.03] dark:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]">
      {/* Title bar */}
      <div className="flex items-center gap-3 border-b bg-muted/40 px-3 sm:px-4">
        <div className="hidden gap-1.5 sm:flex" aria-hidden>
          <span className="size-2.5 rounded-full bg-foreground/15" />
          <span className="size-2.5 rounded-full bg-foreground/15" />
          <span className="size-2.5 rounded-full bg-foreground/15" />
        </div>
        <div role="tablist" aria-label="Live components" className="thin-scrollbar flex flex-1 overflow-x-auto sm:ml-3">
          {TABS.map((tab) => {
            const selected = tab.name === active.name;
            return (
              <button
                key={tab.name}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActive(tab)}
                className={cn(
                  "relative shrink-0 px-3 py-3 font-mono text-[12px] transition-colors",
                  selected ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {tab.name}.tsx
                {selected && (
                  <motion.span
                    layoutId="showcase-tab"
                    className="absolute inset-x-2 -bottom-px h-px bg-foreground"
                    transition={{ type: "spring", stiffness: 500, damping: 40 }}
                  />
                )}
              </button>
            );
          })}
        </div>
        <Link
          href={docsPath.get(active.name) ?? "/components"}
          className="hidden items-center gap-1 text-[12px] text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
        >
          Docs
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>

      {/* Stage */}
      <div
        className={cn(
          "relative h-[300px] touch-manipulation select-none overflow-hidden sm:h-[440px]",
          active.dark ? "bg-black" : "bg-card",
        )}
        // A soft spotlight under the component instead of a texture, so
        // nothing competes with it (the keyboard is already a grid of shapes).
        style={
          active.dark
            ? undefined
            : {
                backgroundImage:
                  "radial-gradient(ellipse 55% 60% at 50% 55%, color-mix(in oklch, var(--foreground) 6%, transparent), transparent 75%)",
              }
        }
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.name}
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.25, ease: [0.2, 0, 0.2, 1] }}
            className={cn("absolute inset-0 flex items-center justify-center", !active.dark && "p-4 sm:p-10")}
          >
            {active.node}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Install line */}
      <div className="flex items-center gap-3 border-t bg-muted/40 py-2 pl-4 pr-2">
        <span className="select-none font-mono text-[12px] text-muted-foreground/60">$</span>
        <code className="thin-scrollbar flex-1 overflow-x-auto whitespace-nowrap font-mono text-[12.5px] text-foreground">
          {command}
        </code>
        <CopyButton value={command} label="Copy" />
      </div>
    </div>
  );
}
