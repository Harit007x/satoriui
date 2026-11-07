"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { MotionConfig, motion } from "motion/react";
import { cn } from "@/lib/utils";
import { DOCS_SCROLL_ID } from "./docs-scroll";
import { useNavigationEntrance } from "./page-enter";

export type TocItem = {
  id: string;
  label: string;
  /** A short line under the label, e.g. "Live component demo". */
  description?: string;
  /** Smaller entries listed under the item, such as file names. */
  children?: { id?: string; label: string }[];
};

/** How far below the top of the scroll area a heading counts as "being read". */
const READING_LINE = 120;

export function Toc({
  items,
  title = "On this page",
  subtitle = "Jump to a section on this page.",
}: {
  items: TocItem[];
  title?: string;
  subtitle?: string;
}) {
  const [active, setActive] = useState(items[0]?.id);
  const entrance = useNavigationEntrance();
  // Set when an entry is clicked: that entry stays current until the reader
  // scrolls by hand. Without this a short last section could never be picked,
  // and the jump itself would be second-guessed by the scroll it causes.
  const pinned = useRef<string | null>(null);

  useEffect(() => {
    const ids = items.map((i) => i.id);
    const column = document.getElementById(DOCS_SCROLL_ID);
    // From lg up the content column scrolls; below that, the window does.
    const columnScrolls = () => !!column && getComputedStyle(column).overflowY !== "visible";

    const update = () => {
      if (pinned.current) return;
      const headings = ids
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => Boolean(el));
      if (headings.length === 0) return;

      const inColumn = columnScrolls();
      const top = inColumn ? column!.getBoundingClientRect().top : 56; // 56: the top bar
      const atBottom = inColumn
        ? column!.scrollTop + column!.clientHeight >= column!.scrollHeight - 4
        : window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;

      // The current section is the last one whose heading has passed the
      // reading line. At the very bottom the last section wins, since it may
      // be too short to ever reach the line.
      let current = headings[0].id;
      for (const h of headings) if (h.getBoundingClientRect().top <= top + READING_LINE) current = h.id;
      if (atBottom && (inColumn ? column!.scrollTop : window.scrollY) > 0) current = headings[headings.length - 1].id;
      setActive(current);
    };

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    // Any scrolling the reader does themselves ends a click's pin.
    const unpin = () => {
      pinned.current = null;
    };

    // Arriving on a link to a section (#usage) selects that section.
    const fromHash = decodeURIComponent(window.location.hash.slice(1));
    const owner = items.find((i) => i.id === fromHash || i.children?.some((c) => c.id === fromHash));
    if (owner) pinned.current = owner.id;
    frame = requestAnimationFrame(() => (owner ? setActive(owner.id) : update()));

    column?.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("wheel", unpin, { passive: true });
    window.addEventListener("touchmove", unpin, { passive: true });
    window.addEventListener("keydown", unpin);
    return () => {
      cancelAnimationFrame(frame);
      column?.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("wheel", unpin);
      window.removeEventListener("touchmove", unpin);
      window.removeEventListener("keydown", unpin);
    };
  }, [items]);

  const select = (id: string) => {
    pinned.current = id;
    setActive(id);
  };

  return (
    <MotionConfig reducedMotion="user">
      <nav aria-label={title}>
        <p className="eyebrow">{title}</p>
        {subtitle && <p className="mt-2 text-[12.5px] text-muted-foreground">{subtitle}</p>}
        {/* data-toc-enter: after a page change the entries rise in one by one (globals.css). */}
        <ul className="mt-6 border-l" data-toc-enter={entrance || undefined}>
          {items.map((item, index) => {
            const isActive = active === item.id;
            return (
              <li key={item.id} className="relative py-1.5" style={{ "--i": index } as CSSProperties}>
                {/* The marker glides along the guide line to the current section. */}
                {isActive && (
                  <motion.span
                    aria-hidden
                    layoutId="toc-marker"
                    className="absolute -left-px top-1.5 bottom-1.5 w-0.5 rounded-full bg-foreground"
                    transition={{ type: "spring", stiffness: 600, damping: 45, mass: 0.6 }}
                  />
                )}
                <a
                  href={`#${item.id}`}
                  onClick={() => select(item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className="group block pl-4"
                >
                  <span
                    className={cn(
                      "block text-[13px] transition-colors duration-200",
                      isActive ? "font-medium text-foreground" : "text-muted-foreground group-hover:text-foreground",
                    )}
                  >
                    {item.label}
                  </span>
                  {item.description && (
                    <span className="mt-0.5 block text-[11.5px] text-muted-foreground/80">{item.description}</span>
                  )}
                </a>
                {item.children && item.children.length > 0 && (
                  <ul className="mt-2 space-y-1.5 pl-5">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <a
                          href={`#${child.id ?? item.id}`}
                          onClick={() => select(item.id)}
                          className="block break-all font-mono text-[11px] leading-snug text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {child.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </MotionConfig>
  );
}
