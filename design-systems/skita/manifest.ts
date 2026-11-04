import type { DesignSystemManifest } from "@/design-systems/types";

/**
 * Everything the docs need to describe Skita that is not already in the
 * stylesheet: the pitch, the rules, and which tokens to swatch. Sizes are
 * quoted at the 110% desktop scale the stylesheet draws at.
 */
export const skita: DesignSystemManifest = {
  slug: "skita",
  title: "Skita",
  tagline: "Dense, monospaced, one green.",
  description:
    "A workspace system for project and task tools: Geist Mono as the interface face, Instrument Sans for titles, zinc neutrals with a single green, hairline rings instead of borders, tinted status colour and compact controls drawn 10% larger on desktop.",
  scopeClass: "ds-skita",
  fonts: [
    {
      role: "Interface",
      family: "Geist Mono",
      note: "Every label, field, table, button and card title. Tabular figures come free.",
      className: "",
    },
    {
      role: "Titles",
      family: "Instrument Sans",
      note: "Opt-in with font-heading: page titles and headline numbers, nothing else.",
      className: "font-heading",
    },
  ],
  fontSetup: {
    code: `import { Geist_Mono, Instrument_Sans } from "next/font/google";

const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
const heading = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument-sans" });

<body className={\`\${mono.variable} \${heading.variable}\`}>`,
    note: "Outside Next.js, @fontsource-variable/geist-mono and @fontsource-variable/instrument-sans work too: the stack also names both families directly.",
  },
  principles: [
    {
      title: "Mono by default",
      body: "Geist Mono is the body face, so the interface reads like a well-set terminal. Instrument Sans appears only where a page names itself or a number is the point.",
    },
    {
      title: "One green, two jobs",
      body: "Green paints the one action and marks work as done. The fill (primary) and the text (primary-ink) split in dark mode, so each stays legible in its role.",
    },
    {
      title: "Tints, not solids",
      body: "Status lives behind words as a 10 to 15% tint. Even the destructive button is a red tint. The only solid colour on screen is the primary button.",
    },
    {
      title: "Rings, not borders",
      body: "Cards, menus and dialogs carry a ring of the text colour at 10%, which reads the same on white, zinc and black. Shadows are Tailwind's xs to md, used sparingly.",
    },
    {
      title: "Dense, then a little larger",
      body: "Compact controls (sm is the everyday button) drawn 10% larger on desktop, and small type that starts at 14px on phones, so it reads at 100% zoom.",
    },
    {
      title: "Quiet motion",
      body: "Hover fades over 150ms, a press nudges down 1px, dialogs arrive in 100ms and menus open instantly. Focus is a neutral zinc ring: green is never spent on focus.",
    },
  ],
  foundationNotes: {
    colour: "Zinc for everything and one green. Status hues only ever appear as tints behind words.",
    type: "Two faces. Geist Mono carries the interface; Instrument Sans carries page titles and headline numbers. Sizes are quoted at the 110% desktop scale.",
    shape: "One radius and fractions of it. Depth is a 10% ring or one of Tailwind's small shadows, rarely both.",
  },
  colors: [
    {
      group: "Action",
      swatches: [
        { name: "primary", token: "--ds-primary", usage: "The primary button, checked controls, the filled tile" },
        { name: "primary-ink", token: "--ds-primary-ink", usage: "Green as text: links, the active nav row, badges" },
        { name: "primary-tint", token: "--ds-primary-tint", usage: "The default badge, the active nav row, icon wells" },
      ],
    },
    {
      group: "Status",
      swatches: [
        { name: "warning", token: "--ds-warning", usage: "In progress. Shown as a tint, or an icon colour" },
        { name: "info", token: "--ds-info", usage: "In review. The one tint that keeps an outline" },
        { name: "danger", token: "--ds-danger", usage: "Destructive and overdue. A tint even on buttons" },
      ],
    },
    {
      group: "Surfaces",
      swatches: [
        { name: "canvas", token: "--ds-bg-canvas", usage: "The sidebar and the ground the panel sits on" },
        { name: "panel", token: "--ds-bg-panel", usage: "The content sheet and cards" },
        { name: "muted", token: "--ds-bg-muted", usage: "Tab tracks, hovers, skeletons, selected rows" },
        { name: "raised", token: "--ds-bg-raised", usage: "Menus and dialogs" },
      ],
    },
    {
      group: "Text and lines",
      swatches: [
        { name: "foreground", token: "--ds-text-primary", usage: "Body, headings and table headers" },
        { name: "muted", token: "--ds-text-muted", usage: "Descriptions, IDs, timestamps" },
        { name: "border", token: "--ds-border", usage: "Fields, rows and the panel edge" },
        { name: "ring", token: "--ds-ring", usage: "Focus: neutral, never green" },
      ],
    },
  ],
  typeScale: [
    { name: "stat", className: "font-heading text-xl font-medium", spec: "22px · Instrument · 500" },
    { name: "page title", className: "font-heading text-lg font-medium", spec: "19.8px · Instrument · 500" },
    { name: "card title", className: "text-sm font-medium", spec: "15.4px · Mono · 500" },
    { name: "body", className: "text-xs/relaxed", spec: "13.2 / 21.5 · Mono · 400" },
    { name: "small", className: "text-2xs", spec: "12.1px · Mono · 400" },
    { name: "label", className: "text-3xs font-medium uppercase tracking-wider", spec: "11px · +0.05em · 500" },
  ],
  textSizes: ["2xs", "3xs"],
  radii: [
    { name: "box", px: 4, className: "rounded-[var(--ds-radius-box)]" },
    { name: "tag", px: 6.6, className: "rounded-[var(--ds-radius-sm)]" },
    { name: "control", px: 8.8, className: "rounded-[var(--ds-radius-md)]" },
    { name: "card", px: 11, className: "rounded-[var(--ds-radius-lg)]" },
    { name: "dialog", px: 15.4, className: "rounded-[var(--ds-radius-xl)]" },
  ],
  elevation: [
    { name: "ring", token: "--ds-elev-ring", usage: "Cards, menus, dialogs: the text colour at 10%" },
    { name: "xs", token: "--ds-elev-xs", usage: "The content panel on the canvas" },
    { name: "sm", token: "--ds-elev-sm", usage: "Stat tiles" },
    { name: "md", token: "--ds-elev-md", usage: "Menus and select lists" },
  ],
  palettes: [{ id: "default", label: "Skita", accent: "#15803d", brand: "#18181b" }],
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
      description: "A KPI tile with the number in Instrument Sans. One filled, green tile per row at most.",
    },
    {
      name: "ListGroup",
      file: "list-group.tsx",
      description: "An inset grouped list for settings and feeds: lines between rows only, the heading outside the surface.",
    },
    {
      name: "CascadeLoader",
      file: "cascade-loader.tsx",
      description: "Four squares and a travelling pulse, for work measured in minutes. Paints in currentColor.",
    },
    {
      name: "PageHeader",
      file: "page-header.tsx",
      description: "Every screen opens with a title in the heading face, a subtitle and its actions on the same row.",
    },
  ],
};
