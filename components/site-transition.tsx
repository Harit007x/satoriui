"use client";

import { ViewTransition, type ReactNode } from "react";

/**
 * Animates switching between the two halves of the site: the marketing home
 * page and the docs shell. They use different layouts, so going from one to
 * the other replaces the whole page, and without this the switch is a hard cut.
 *
 * Wrap each half's outermost element. On navigation the outgoing half sinks
 * back into a blur while the incoming one rises in a beat behind it (the
 * `site-*` view-transition classes in globals.css).
 *
 * React only plays enter/exit for a <ViewTransition> with no DOM element above
 * it in the swapped part of the tree, so this must be the first thing the page
 * or shell renders. `default="none"` keeps it still on navigation inside one
 * half, so the docs' own page transitions (PageEnter) play unchanged.
 */
export function SiteTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="site-in" exit="site-out" default="none">
      {children}
    </ViewTransition>
  );
}
