"use client";

import { ViewTransition, useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

/* Set after the first page has hydrated. Until then pages render without
   the fallback entrance, so server HTML is never hidden waiting for JavaScript. */
let hydrated = false;

/**
 * True when this component mounted after a client navigation, false on the
 * first page load. For entrance animations that should only play when moving
 * between pages, never over server-rendered HTML.
 */
export function useNavigationEntrance() {
  const [animate] = useState(() => hydrated);
  useEffect(() => {
    hydrated = true;
  }, []);
  return animate;
}

type PageEnterProps = {
  children: ReactNode;
  /** "rise" for the content column, "fade" for the right rail. */
  variant?: "rise" | "fade";
  as?: "div" | "aside";
  id?: string;
  className?: string;
};

/**
 * One animated region of a docs page (the content column or the rail).
 *
 * Where the browser has View Transitions, navigating swaps the old region for
 * the new one as a crossfade: the old fades out and lifts while the new rises
 * in (the `docs-*` view-transition classes in globals.css). Elsewhere the new
 * page's sections rise in on their own (`data-page-enter`, also in globals.css).
 *
 * React only plays enter/exit for a <ViewTransition> with no DOM element above
 * it in the part of the tree that was swapped. So this must be the first thing
 * a page renders: DocsPage returns these directly, inside the shell's <main>,
 * which stays mounted across navigation.
 */
export function PageEnter({ children, variant = "rise", as: Tag = "div", id, className }: PageEnterProps) {
  const pathname = usePathname();
  const animate = useNavigationEntrance();

  const rise = variant === "rise";
  return (
    <ViewTransition
      // Keyed by path so a new page is always an exit plus an enter, even if
      // React would otherwise reuse this subtree.
      key={pathname}
      enter={rise ? "docs-page-in" : "docs-rail-in"}
      exit={rise ? "docs-page-out" : "docs-rail-out"}
      // Same-page updates (hash changes, the generator's shareable URL) stay still.
      default="none"
    >
      <Tag id={id} data-page-enter={animate ? variant : undefined} className={className}>
        {children}
      </Tag>
    </ViewTransition>
  );
}
