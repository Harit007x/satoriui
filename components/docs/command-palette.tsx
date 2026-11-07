"use client";

import { type ReactNode, useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CornerDownLeft, Search } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useIsPresent,
  useReducedMotion,
  type Transition,
} from "motion/react";
import { cn } from "@/lib/utils";
import { SideNavItem, SideNavbar } from "@/utils/types";

/** Shared with the top-bar search pill so it morphs into the notch. */
export const SEARCH_SURFACE_ID = "docs-search-surface";
export const SEARCH_ICON_ID = "docs-search-icon";
export const MORPH_SPRING: Transition = { type: "spring", bounce: 0.18, duration: 0.5 };
/** Closing is quicker and doesn't bounce, so the pill settles straight away. */
export const MORPH_CLOSE: Transition = { type: "spring", bounce: 0, duration: 0.28 };
/** The highlight gliding between results: quick, no wobble, like the sidebar's. */
const CURSOR_SPRING: Transition = { type: "spring", stiffness: 700, damping: 45, mass: 0.5 };

const NOTCH_RADIUS = 14;
// Ear size and curve. 0.55 would be a circular arc; higher eases the curve
// into the edges more gradually, which reads smoother at the joins.
const EAR_W = 16;
const EAR_H = 20;
const EAR_SMOOTHING = 0.7;
// A soft hairline plus a lift shadow. As a drop-shadow it follows the panel
// and the ears together, so the curves carry the same edge as the sides.
const NOTCH_OUTLINE = [
  "drop-shadow(0 0 0.6px color-mix(in oklch, var(--foreground) 22%, transparent))",
  "drop-shadow(0 16px 32px rgb(0 0 0 / 0.12))",
].join(" ");

type Entry = SideNavItem & { group: string };

type CommandPaletteProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  gettingStarted: SideNavItem[];
  designSystems?: SideNavItem[];
  groups: SideNavbar[];
};

export function CommandPalette({
  open,
  onOpenChange,
  gettingStarted,
  designSystems = [],
  groups,
}: CommandPaletteProps) {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  // The last real pointer position over the list. Scrolling the list under a
  // resting mouse makes the browser fire mouse events at the same position;
  // those must not pull the highlight back while arrowing.
  const pointer = useRef<{ x: number; y: number } | null>(null);
  // What had focus before opening (the search pill), to hand focus back on close.
  const returnFocus = useRef<HTMLElement | null>(null);

  const entries = useMemo<Entry[]>(
    () => [
      ...gettingStarted.map((i) => ({ ...i, group: "Getting started" })),
      ...designSystems.map((i) => ({ ...i, group: "Design systems" })),
      ...groups.flatMap((g) => g.items.map((i) => ({ ...i, group: g.title }))),
    ],
    [gettingStarted, designSystems, groups],
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.group.toLowerCase().includes(q) ||
        (e.name ?? "").includes(q),
    );
  }, [entries, query]);

  // Reset on open and focus the input; on close, focus goes back where it was.
  useEffect(() => {
    if (open) {
      returnFocus.current = document.activeElement as HTMLElement | null;
      pointer.current = null;
      setQuery("");
      setCursor(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (returnFocus.current) {
      returnFocus.current.focus({ preventScroll: true });
      returnFocus.current = null;
    }
  }, [open]);

  useEffect(() => setCursor(0), [query]);

  // Keep the highlighted row in view.
  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-index="${cursor}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [cursor]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    document.addEventListener("keydown", onKey);
    // Restore what was there, so closing over the open mobile drawer keeps
    // its scroll lock.
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onOpenChange]);

  const go = (entry: Entry) => {
    onOpenChange(false);
    router.push(entry.path);
  };

  // Group results while preserving order.
  const grouped = results.reduce<Record<string, Entry[]>>((acc, e) => {
    (acc[e.group] ??= []).push(e);
    return acc;
  }, {});
  let runningIndex = -1;

  // The top-bar pill only exists from md up; below that the notch drops in
  // on its own instead of morphing out of a hidden element.
  const morph =
    !reduceMotion &&
    typeof window !== "undefined" &&
    window.matchMedia("(min-width: 768px)").matches;
  const morphTransition: Transition = reduceMotion ? { duration: 0 } : MORPH_SPRING;
  const fadeIn: Transition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.2, delay: morph ? 0.14 : 0.06 };
  const fadeOut: Transition = { duration: reduceMotion ? 0 : 0.08 };

  return (
    <AnimatePresence>
      {open && (
        <DialogLayer key="command-palette">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
            className="absolute inset-0 bg-background/60 backdrop-blur-sm"
            onClick={() => onOpenChange(false)}
          />

          {/* The notch: flush with the top edge, rounded only at the bottom,
              with concave "ears" that blend it into the edge of the screen. */}
          <motion.div
            layoutId={morph ? SEARCH_SURFACE_ID : undefined}
            initial={morph ? false : { opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={morph ? undefined : { opacity: 0, y: -24 }}
            transition={morphTransition}
            style={{
              borderTopLeftRadius: 0,
              borderTopRightRadius: 0,
              borderBottomLeftRadius: NOTCH_RADIUS,
              borderBottomRightRadius: NOTCH_RADIUS,
              filter: NOTCH_OUTLINE,
            }}
            className="relative w-full max-w-xl bg-popover"
          >
            <NotchEar side="left" fadeIn={fadeIn} fadeOut={fadeOut} />
            <NotchEar side="right" fadeIn={fadeIn} fadeOut={fadeOut} />

            <motion.div
              layout
              transition={morphTransition}
              style={{
                borderBottomLeftRadius: NOTCH_RADIUS,
                borderBottomRightRadius: NOTCH_RADIUS,
              }}
              className="overflow-hidden"
            >
              <div className="flex h-11 items-center gap-2.5 border-b px-4">
                <motion.span
                  layoutId={morph ? SEARCH_ICON_ID : undefined}
                  transition={morphTransition}
                  className="flex"
                >
                  <Search className="size-4 text-primary" />
                </motion.span>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: fadeIn }}
                  exit={{ opacity: 0, transition: fadeOut }}
                  className="flex flex-1 items-center gap-2"
                >
                  <input
                    ref={inputRef}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    // A combobox: focus stays in the input, and the highlighted
                    // result is announced through aria-activedescendant.
                    role="combobox"
                    aria-label="Search components"
                    aria-expanded="true"
                    aria-controls={listId}
                    aria-autocomplete="list"
                    aria-activedescendant={results[cursor] ? `${listId}-${cursor}` : undefined}
                    onKeyDown={(e) => {
                      if (e.key === "Tab") {
                        // Keep focus in the dialog; results are reached with the arrows.
                        e.preventDefault();
                      } else if (e.key === "ArrowDown") {
                        e.preventDefault();
                        setCursor((c) => Math.min(c + 1, results.length - 1));
                      } else if (e.key === "ArrowUp") {
                        e.preventDefault();
                        setCursor((c) => Math.max(c - 1, 0));
                      } else if (e.key === "Enter" && results[cursor]) {
                        e.preventDefault();
                        go(results[cursor]);
                      }
                    }}
                    placeholder="Search components…"
                    className="h-11 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  />
                  <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                    Esc
                  </kbd>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0, transition: fadeIn }}
                exit={{ opacity: 0, transition: fadeOut }}
              >
                {/* layoutScroll: the gliding highlight measures correctly while the list is scrolled. */}
                <motion.div
                  ref={listRef}
                  id={listId}
                  role="listbox"
                  aria-label="Results"
                  layoutScroll
                  className="thin-scrollbar max-h-[55vh] overflow-y-auto p-2"
                >
                  {results.length === 0 && (
                    <motion.p
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.2 }}
                      className="px-3 py-8 text-center text-sm text-muted-foreground"
                    >
                      No components match “{query}”.
                    </motion.p>
                  )}
                  {Object.entries(grouped).map(([group, items]) => (
                    <div key={group} role="group" aria-label={group} className="mb-1">
                      <p aria-hidden className="eyebrow px-3 py-1.5">{group}</p>
                      {items.map((item) => {
                        runningIndex += 1;
                        const index = runningIndex;
                        const selected = cursor === index;
                        return (
                          <button
                            key={item.path}
                            id={`${listId}-${index}`}
                            type="button"
                            role="option"
                            aria-selected={selected}
                            tabIndex={-1}
                            data-index={index}
                            onPointerMove={(e) => {
                              const last = pointer.current;
                              if (last && last.x === e.clientX && last.y === e.clientY) return;
                              pointer.current = { x: e.clientX, y: e.clientY };
                              if (!selected) setCursor(index);
                            }}
                            onClick={() => go(item)}
                            className={cn(
                              "relative flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors duration-150",
                              selected ? "text-foreground" : "text-foreground/80",
                            )}
                          >
                            {/* One highlight, handed from row to row. */}
                            {selected && (
                              <motion.span
                                aria-hidden
                                layoutId="palette-cursor"
                                className="absolute inset-0 rounded-md bg-accent"
                                transition={reduceMotion ? { duration: 0 } : CURSOR_SPRING}
                              />
                            )}
                            <span className="relative flex-1">{item.title}</span>
                            {item.badge && (
                              <span className="relative rounded bg-green/15 px-1.5 py-px font-mono text-[9.5px] font-semibold uppercase tracking-wider text-green">
                                {item.badge}
                              </span>
                            )}
                            <span className="relative font-mono text-[11px] text-muted-foreground/70">
                              {item.name ?? item.path.replace("/components", "") ?? ""}
                            </span>
                            {selected && (
                              <motion.span
                                className="relative flex"
                                initial={{ opacity: 0, x: -4 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: reduceMotion ? 0 : 0.15 }}
                              >
                                <CornerDownLeft className="size-3.5 text-muted-foreground" />
                              </motion.span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </motion.div>

                <div className="flex items-center gap-4 border-t px-4 py-2.5 text-[11px] text-muted-foreground">
                  <span>
                    <kbd className="rounded border bg-muted px-1">↑</kbd>{" "}
                    <kbd className="rounded border bg-muted px-1">↓</kbd> navigate
                  </span>
                  <span>
                    <kbd className="rounded border bg-muted px-1">↵</kbd> open
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </DialogLayer>
      )}
    </AnimatePresence>
  );
}

/**
 * The full-screen dialog layer. While it plays its exit animation it stops
 * taking clicks, so a misclick-close can be undone by clicking the search
 * pill again straight away instead of waiting for the animation to finish.
 */
function DialogLayer({ children }: { children: ReactNode }) {
  const isPresent = useIsPresent();
  return (
    <div
      role="dialog"
      aria-modal={isPresent}
      aria-hidden={!isPresent || undefined}
      aria-label="Search components"
      className={cn(
        "fixed inset-0 z-50 flex items-start justify-center px-4",
        !isPresent && "pointer-events-none",
      )}
    >
      {children}
    </div>
  );
}

/**
 * A concave corner that joins the notch's side to the top edge of the screen.
 * Fill only: the notch's outline comes from a drop-shadow on the whole shell,
 * which traces the panel and both ears as one silhouette, with no seams.
 */
function NotchEar({
  side,
  fadeIn,
  fadeOut,
}: {
  side: "left" | "right";
  fadeIn: Transition;
  fadeOut: Transition;
}) {
  const W = EAR_W;
  const H = EAR_H;
  const k = EAR_SMOOTHING;
  // A cubic curve, tangent to the top edge and to the notch's side. It runs
  // 1px into the panel so no hairline gap can open between ear and panel.
  // Drawn for the left side; the right side is its mirror image.
  const d =
    side === "left"
      ? `M0 0 H${W + 1} V${H} H${W} C${W} ${H * (1 - k)} ${W * (1 - k)} 0 0 0 Z`
      : `M${W + 1} 0 H0 V${H} H1 C1 ${H * (1 - k)} ${1 + W * k} 0 ${W + 1} 0 Z`;
  return (
    <motion.svg
      aria-hidden
      width={W + 1}
      height={H}
      viewBox={`0 0 ${W + 1} ${H}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: fadeIn }}
      exit={{ opacity: 0, transition: fadeOut }}
      className="pointer-events-none absolute top-0"
      style={{ [side]: -W }}
    >
      <path d={d} fill="var(--popover)" />
    </motion.svg>
  );
}
