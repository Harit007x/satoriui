import type { ReactNode } from "react";
import { DESIGN_SYSTEMS } from "@/design-systems";
import { BlockSystemProvider, type SystemOption } from "./_components/system-context";

/** Holds the chosen design system across every block page. */
export default function BlocksLayout({ children }: { children: ReactNode }) {
  const systems: SystemOption[] = DESIGN_SYSTEMS.map((ds) => ({
    slug: ds.slug,
    title: ds.title,
    scopeClass: ds.scopeClass,
    swatch: [ds.palettes[0]?.accent ?? "#888", ds.palettes[0]?.brand ?? "#444"],
  }));
  return <BlockSystemProvider systems={systems}>{children}</BlockSystemProvider>;
}
