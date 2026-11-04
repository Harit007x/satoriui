import type { DesignSystemManifest } from "@/design-systems/types";

/**
 * Everything the docs need to describe Shunry that is not already in the
 * stylesheet: the pitch, the rules, and which tokens to swatch. Shunry shares
 * Cueit's type scale, radii and palettes; its grounds, chrome and selection
 * are its own.
 */
export const shunry: DesignSystemManifest = {
  slug: "shunry",
  title: "Shunry",
  tagline: "Orange action on warm greige, Apple-grade type.",
  description:
    "An Apple-inspired system for an AI writing studio: continuous corners and a ten-step type scale with per-size tracking, set on three warm greige grounds that separate sidebar, canvas and card without a shadow. Orange carries every action and purple is identity; chrome is opaque, selection is a neutral scrim, and one serif italic phrase is allowed per headline.",
  scopeClass: "ds-shunry",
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
    {
      role: "Accents",
      family: "Instrument Serif italic",
      note: "One phrase of a headline at a time, as font-serif italic. Never body text.",
      className: "font-serif italic font-normal",
    },
  ],
  fontSetup: {
    code: `import { Hanken_Grotesk, Instrument_Serif, JetBrains_Mono } from "next/font/google";

const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken-grotesk" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-instrument-serif" });

<body className={\`\${sans.variable} \${mono.variable} \${serif.variable}\`}>`,
    note: "Apple hardware gets SF Pro through the system stack; everyone else gets Hanken Grotesk. Instrument Serif is italic only, so load just that style. Any loader works as long as the variables exist, or the families are available by name.",
  },
  principles: [
    {
      title: "Warm grounds do the lifting",
      body: "Three greige grounds five points apart: the sidebar deepest, the canvas one step up, cards the only true white. A card reads as raised without a shadow doing the work.",
    },
    {
      title: "Opaque chrome, one frame",
      body: "The sidebar and the top bar share one opaque ground, so they read as a single frame around the content. Translucent material is kept for menus and tooltips that float over it.",
    },
    {
      title: "Selection is tone, not colour",
      body: "The active nav row is a 6% neutral scrim plus semibold, not an accent wash. The accent stays for things that are actually actions.",
    },
    {
      title: "Type with tracking",
      body: "Ten steps from Display to Caption, tracking negative as size goes up and positive as it goes down. Mono uppercase marks data about the content; one serif italic phrase can lift a headline.",
    },
    {
      title: "Press, do not flash",
      body: "Hover steps a fill one stop darker over 140ms. Press shrinks to 97% over 80ms. Focus is a 3.5px halo at 26%, keyboard only, never removed.",
    },
    {
      title: "Orange acts, purple is identity",
      body: "Shunry ships with the colour swap on: deep orange carries every action in light, bright orange with an ink label in dark, and purple fills the one point of emphasis a view gets. data-swap=\"off\" returns the Cueit order.",
    },
  ],
  foundationNotes: {
    colour: "Semantic roles on warm grounds. The surfaces moved warm and the text ramp deliberately did not: grey type at 11 to 15px shows no hue, and it keeps its tuned contrast.",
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
        { name: "success", token: "--ds-success", usage: "Completion. The switch is green, not orange" },
        { name: "info", token: "--ds-info", usage: "In progress, informational" },
        { name: "warning", token: "--ds-warning", usage: "Needs attention. A status, never the brand" },
        { name: "danger", token: "--ds-danger", usage: "Failed, destructive" },
      ],
    },
    {
      group: "Surfaces",
      swatches: [
        { name: "sidebar", token: "--ds-bg-sidebar", usage: "The sidebar and top bar: the deepest ground" },
        { name: "canvas", token: "--ds-bg-canvas", usage: "The page, one step up" },
        { name: "surface", token: "--ds-bg-surface", usage: "Cards and tiles: the only true white" },
        { name: "sunken", token: "--ds-bg-sunken", usage: "Table heads, secondary fills" },
        { name: "track", token: "--ds-bg-track", usage: "The segmented control's groove" },
        { name: "raised", token: "--ds-bg-raised", usage: "Sheets, popovers, the segmented thumb" },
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
    { id: "default", label: "Shunry", accent: "#a96016", brand: "#7c63c6" },
    { id: "cobalt", label: "Cobalt", accent: "#0a7c37", brand: "#2563eb" },
    { id: "beacon", label: "Beacon", accent: "#0d7db5", brand: "#2c68f6" },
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
      description: "Apple's segmented control on its own track ground: the thumb slides, the track never animates.",
    },
    {
      name: "PageHeader",
      file: "page-header.tsx",
      description: "Every screen opens with a title, a subtitle and its actions on the same row, with room for a Beta tag.",
    },
    {
      name: "ListGroup",
      file: "list-group.tsx",
      description: "Apple's inset grouped list: hairlines between rows only, the heading outside the surface.",
    },
    {
      name: "CascadeLoader",
      file: "cascade-loader.tsx",
      description: "Four squares and a travelling pulse, for work that takes minutes. Paints in currentColor.",
    },
  ],
};
