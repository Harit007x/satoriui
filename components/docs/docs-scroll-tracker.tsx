"use client";

import { useEffect, useRef, useState, type ComponentProps } from "react";
import ScrollTracker from "@/packages/scroll-tracker/scroll-tracker";
import { cn } from "@/lib/utils";
import { DOCS_SCROLL_ID } from "./docs-scroll";

/**
 * A ScrollTracker for docs pages. From lg up the content column scrolls
 * instead of the window, so it tracks that column (still pinned to the top
 * of the viewport); below lg it tracks the window as usual.
 */
export function DocsScrollTracker({ className, ...props }: ComponentProps<typeof ScrollTracker>) {
  const columnRef = useRef<HTMLElement | null>(null);
  const [mode, setMode] = useState<"window" | "column" | null>(null);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const update = () => {
      const column = document.getElementById(DOCS_SCROLL_ID);
      columnRef.current = query.matches ? column : null;
      setMode(query.matches && column ? "column" : "window");
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  if (mode === null) return null;
  return mode === "column" ? (
    // key: remount when switching, so useScroll attaches to the right scroller.
    <ScrollTracker key="column" {...props} container={columnRef} className={cn("fixed", className)} />
  ) : (
    <ScrollTracker key="window" {...props} className={className} />
  );
}
