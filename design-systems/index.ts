import { cueit } from "./cueit/manifest";
import { skita } from "./skita/manifest";
import type { DesignSystemManifest } from "./types";

/** Every design system Satori UI ships, in display order. */
export const DESIGN_SYSTEMS: DesignSystemManifest[] = [cueit, skita];

export function getDesignSystem(slug: string): DesignSystemManifest | undefined {
  return DESIGN_SYSTEMS.find((ds) => ds.slug === slug);
}
