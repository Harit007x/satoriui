import type { DesignSystemManifest } from "@/design-systems/types";

/**
 * Everything the docs need to describe Cueit that is not already in the
 * stylesheet: the pitch, the rules, and which tokens to swatch.
 */
export const cueit: DesignSystemManifest = {
  slug: "cueit",
  title: "Cueit",
  tagline: "Quiet, continuous, Apple-grade.",
  description:
    "An Apple-inspired system for SaaS admin surfaces: continuous corners, a ten-step type scale with per-size tracking, hairline separators, near-invisible elevation, translucent chrome and motion that leaves fast and settles slowly.",
  scopeClass: "ds-cueit",
  fonts: [
    {
      role: "Speaks",
      family: "SF Pro / Hanken Grotesk",
      note: "SF Pro on Apple hardware via -apple-system; Hanken Grotesk everywhere else.",
      className: "",
    },
    {
      role: "Counts",
      family: "SF Mono / JetBrains Mono",
      note: "Uppercase at 11px with +0.9px tracking marks anything that is data about the content.",
      className: "font-mono",
    },
  ],
  fontSetup: {
    code: `import { Hanken_Grotesk, JetBrains_Mono } from "next/font/google";

const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken-grotesk" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

<body className={\`\${sans.variable} \${mono.variable}\`}>`,
    note: "Apple hardware gets SF Pro through the system stack; everyone else gets Hanken Grotesk. Any loader works as long as the two variables exist, or the families are available by name.",
  },
  principles: [
    {
      title: "One action colour",
      body: "Purple owns every routine action. Orange is identity, and exactly one point of emphasis per view. Two orange things in a view means neither works.",
    },
    {
      title: "Continuous corners",
      body: "Four radii, every one a superellipse: 10px buttons and fields, 14px tiles, 18px cards, 24px sheets. Pills are reserved for badges and the search field.",
    },
    {
      title: "Hairlines, not greys",
      body: "Separators are black at 7% or 12%, never a grey ramp step. Depth is a wide, soft shadow or a hairline, never a heavy pair.",
    },
    {
      title: "Type with tracking",
      body: "Ten steps from Display to Caption. Tracking goes negative as size goes up and positive as it goes down, which is what makes it read as Apple rather than generic sans.",
    },
    {
      title: "Press, do not flash",
      body: "Hover steps a fill one stop darker over 140ms. Press shrinks to 97% over 80ms. Focus is a 3.5px halo at 26%, keyboard only, never removed.",
    },
    {
      title: "Materials float, content does not",
      body: "Sidebars, popovers and tooltips are translucent material with blur. Cards, tables and tiles stay fully opaque, always.",
    },
  ],
  foundationNotes: {
    colour: "Semantic roles, not a ramp. Product code reads these; the ramps underneath exist so the roles have somewhere to point.",
    type: "Ten steps, each with its own tracking. Size, line height, tracking and weight travel together, so a step is one class.",
    shape: "Every corner is a superellipse. Depth is one hairline or one wide, soft shadow, never a heavy pair.",
  },
  colors: [
    {
      group: "Action",
      swatches: [
        { name: "action", token: "--ds-accent", usage: "Links, active glyphs, borders, the focus halo" },
        { name: "action-fill", token: "--ds-accent-fill", usage: "The paint a primary button takes; its label is always white" },
        { name: "action-tint", token: "--ds-accent-tint", usage: "Selected rows, icon wells" },
      ],
    },
    {
      group: "Brand",
      swatches: [
        { name: "brand", token: "--ds-brand", usage: "Identity and one emphasis per view" },
        { name: "brand-tint", token: "--ds-brand-tint", usage: "A brand wash behind a label" },
      ],
    },
    {
      group: "Status",
      swatches: [
        { name: "success", token: "--ds-success", usage: "Completion. The switch is green, not purple" },
        { name: "info", token: "--ds-info", usage: "In progress, informational" },
        { name: "warning", token: "--ds-warning", usage: "Needs attention. A status, never the brand" },
        { name: "danger", token: "--ds-danger", usage: "Failed, destructive" },
      ],
    },
    {
      group: "Surfaces",
      swatches: [
        { name: "canvas", token: "--ds-bg-canvas", usage: "The page" },
        { name: "surface", token: "--ds-bg-surface", usage: "Cards and tiles" },
        { name: "sunken", token: "--ds-bg-sunken", usage: "Inset tracks, secondary fills" },
        { name: "raised", token: "--ds-bg-raised", usage: "Sheets and popovers" },
      ],
    },
    {
      group: "Text",
      swatches: [
        { name: "primary", token: "--ds-text-primary", usage: "Body and headings" },
        { name: "secondary", token: "--ds-text-secondary", usage: "Descriptions" },
        { name: "tertiary", token: "--ds-text-tertiary", usage: "Labels, timestamps" },
        { name: "quaternary", token: "--ds-text-quaternary", usage: "Disabled glyphs only" },
      ],
    },
  ],
  typeScale: [
    { name: "display", className: "text-display", spec: "40 / 44 · -0.8 · 700" },
    { name: "title1", className: "text-title1", spec: "32 / 38 · -0.6 · 700" },
    { name: "title2", className: "text-title2", spec: "26 / 32 · -0.45 · 700" },
    { name: "title3", className: "text-title3", spec: "21 / 26 · -0.3 · 600" },
    { name: "headline", className: "text-headline", spec: "17 / 22 · -0.25 · 600" },
    { name: "body", className: "text-body", spec: "15 / 22 · -0.1 · 400" },
    { name: "callout", className: "text-callout", spec: "14 / 20 · -0.05 · 400" },
    { name: "subhead", className: "text-subhead", spec: "13 / 18 · 0 · 400" },
    { name: "footnote", className: "text-footnote", spec: "12 / 16 · +0.05 · 500" },
    { name: "caption", className: "text-caption", spec: "11 / 14 · +0.2 · 400" },
  ],
  textSizes: ["display", "title1", "title2", "title3", "headline", "body", "callout", "subhead", "footnote", "caption"],
  radii: [
    { name: "chip", px: 6, className: "rounded-chip squircle" },
    { name: "control", px: 8, className: "rounded-control squircle" },
    { name: "button", px: 10, className: "rounded-button squircle" },
    { name: "tile", px: 14, className: "rounded-tile squircle" },
    { name: "card", px: 18, className: "rounded-card squircle" },
    { name: "sheet", px: 24, className: "rounded-sheet squircle" },
  ],
  elevation: [
    { name: "xs", token: "--ds-elev-xs", usage: "Active tab, segmented thumb" },
    { name: "sm", token: "--ds-elev-sm", usage: "Cards, tiles" },
    { name: "md", token: "--ds-elev-md", usage: "A hovered interactive card, the filled tile" },
    { name: "lg", token: "--ds-elev-lg", usage: "Popovers, menus, tooltips" },
    { name: "xl", token: "--ds-elev-xl", usage: "Dialogs" },
  ],
  palettes: [
    { id: "default", label: "Cueit", accent: "#7c63c6", brand: "#e08a3e" },
    { id: "cobalt", label: "Cobalt", accent: "#2563eb", brand: "#22c55e" },
    { id: "beacon", label: "Beacon", accent: "#2c68f6", brand: "#12a9f5" },
  ],
  foundation: [
    "button",
    "badge",
    "card",
    "input",
    "label",
    "textarea",
    "checkbox",
    "switch",
    "radio-group",
    "select",
    "tabs",
    "separator",
    "table",
    "avatar",
    "dialog",
    "tooltip",
    "dropdown-menu",
    "skeleton",
    "progress",
    "alert",
    "kbd",
  ],
  extras: [
    {
      name: "StatTile",
      file: "stat-tile.tsx",
      description: "A KPI tile. One filled tile per row is the single point of emphasis a view gets.",
    },
    {
      name: "SegmentedControl",
      file: "segmented-control.tsx",
      description: "Apple's segmented control: the thumb slides, the track never animates.",
    },
    {
      name: "PageHeader",
      file: "page-header.tsx",
      description: "Every screen opens with a title, a subtitle and its actions on the same row.",
    },
  ],
};
