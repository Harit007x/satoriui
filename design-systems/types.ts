export type Swatch = { name: string; token: string; usage: string };

export type DesignSystemManifest = {
  /** URL segment and registry item name. */
  slug: string;
  title: string;
  tagline: string;
  description: string;
  /** The class that scopes every token: put it on <html> or a subtree. */
  scopeClass: string;
  /** Classes applied to a font's specimen inside the scope (e.g. "font-mono"). */
  fonts: { role: string; family: string; note: string; className: string }[];
  /** Install step: how to load the fonts, as code plus one line of advice. */
  fontSetup: { code: string; note: string };
  principles: { title: string; body: string }[];
  /** One line under each Foundations heading. */
  foundationNotes: { colour: string; type: string; shape: string };
  colors: { group: string; swatches: Swatch[] }[];
  typeScale: { name: string; className: string; spec: string }[];
  /**
   * Custom `text-*` font-size steps the stylesheet adds. tailwind-merge must
   * be told about them (install step), or it reads them as colours.
   */
  textSizes: string[];
  radii: { name: string; px: number; className: string }[];
  elevation: { name: string; token: string; usage: string }[];
  palettes: { id: string; label: string; accent: string; brand: string }[];
  /** shadcn/ui primitives this system restyles. */
  foundation: string[];
  /** Components the system adds on top of the foundation. */
  extras: { name: string; file: string; description: string }[];
};
