import type { DesignSystemManifest } from "@/design-systems/types";

/**
 * Everything the docs need to describe Folio that is not already in the
 * stylesheet: the pitch, the rules, and which tokens to swatch.
 */
export const folio: DesignSystemManifest = {
  slug: "folio",
  title: "Folio",
  tagline: "Paper, ink and one vermilion.",
  description:
    "An editorial system for products that publish: reports, research, finance and long reads. Warm paper grounds, ink-black text and buttons, a single vermilion, serif italic titles and figures, small-caps labels, hairline rules in place of shadows and corners that are nearly square.",
  scopeClass: "ds-folio",
  fonts: [
    {
      role: "Display",
      family: "Instrument Serif",
      note: "Set in italic for page titles, card titles and headline figures. Opt in elsewhere with font-editorial.",
      className: "font-editorial italic",
    },
    {
      role: "Reading",
      family: "Geist",
      note: "Body copy, fields, buttons and table cells, at 15px so long text reads comfortably.",
      className: "",
    },
    {
      role: "Labels",
      family: "Geist Mono",
      note: "Small caps with wide tracking: table heads, kickers, badges and data.",
      className: "font-mono uppercase tracking-[0.1em] text-[11px]",
    },
  ],
  fontSetup: {
    code: `import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument-serif",
});

<body className={\`\${sans.variable} \${mono.variable} \${serif.variable}\`}>`,
    note: "Instrument Serif ships one weight; load the italic. The stacks also name each family directly, so @fontsource packages work outside Next.js.",
  },
  principles: [
    {
      title: "Ink does the work",
      body: "Text, rules and the primary button are all the same near-black. A page reads as one printed sheet, not a set of coloured panels.",
    },
    {
      title: "One vermilion",
      body: "Vermilion marks what is live (links, focus, checked controls, progress) and paints the one figure a page is about. Nothing else is red unless it is an error.",
    },
    {
      title: "Serif names, sans reads",
      body: "Instrument Serif italic is for what a page names and the numbers it is about. Everything you read at length or act on is Geist.",
    },
    {
      title: "Rules, not shadows",
      body: "Sheets are separated by hairlines. A full ink rule sits under a masthead and a table head. Only menus and dialogs, which float, cast a shadow.",
    },
    {
      title: "Nearly square",
      body: "Two pixels on controls and cards, three on dialogs, none on tags. The switch is square too. Only avatars are round.",
    },
    {
      title: "Printed focus",
      body: "Focus is a 2px vermilion outline with a 2px offset, the same on every control, never a glow and never removed. Motion is a 120ms fade.",
    },
  ],
  foundationNotes: {
    colour: "Warm paper, ink and one vermilion. Status hues appear only as tints behind words, and the green is muted so it never competes.",
    type: "Three faces with separate jobs: Instrument Serif italic to name, Geist to read, Geist Mono in small caps to label.",
    shape: "Nearly square, and flat. Depth is a hairline rule; only floating surfaces cast a shadow.",
  },
  colors: [
    {
      group: "Ink and vermilion",
      swatches: [
        { name: "black", token: "--ds-black", usage: "Text, rules and the primary button" },
        { name: "red", token: "--ds-red", usage: "Checked controls, progress, focus, the emphasised figure" },
        { name: "red-ink", token: "--ds-red-ink", usage: "Vermilion as text: links and kickers" },
        { name: "red-tint", token: "--ds-red-tint", usage: "Selected rows" },
      ],
    },
    {
      group: "Status",
      swatches: [
        { name: "success", token: "--ds-success", usage: "Published, ahead of plan. Shown as a tint" },
        { name: "warning", token: "--ds-warning", usage: "Embargoed, behind plan" },
        { name: "info", token: "--ds-info", usage: "In review" },
        { name: "danger", token: "--ds-danger", usage: "Errors, retractions and destructive actions" },
      ],
    },
    {
      group: "Paper",
      swatches: [
        { name: "canvas", token: "--ds-bg-canvas", usage: "The page" },
        { name: "surface", token: "--ds-bg-surface", usage: "Cards and fields: a lighter sheet laid on the page" },
        { name: "muted", token: "--ds-bg-muted", usage: "Hovers, skeletons, quiet buttons" },
      ],
    },
    {
      group: "Text and rules",
      swatches: [
        { name: "foreground", token: "--ds-text-primary", usage: "Body and headings" },
        { name: "secondary", token: "--ds-text-secondary", usage: "Standfirsts and long captions" },
        { name: "muted", token: "--ds-text-muted", usage: "Labels, dates, descriptions" },
        { name: "rule", token: "--ds-rule", usage: "Hairlines between rows and around sheets" },
      ],
    },
  ],
  typeScale: [
    { name: "figure", className: "font-editorial text-[48px] leading-none italic", spec: "48px · Instrument Serif italic" },
    { name: "page title", className: "font-editorial text-[38px] leading-[1.05] italic", spec: "38 / 40 · Instrument Serif italic" },
    { name: "card title", className: "font-editorial text-[23px] leading-[1.15] italic", spec: "23px · Instrument Serif italic" },
    { name: "body", className: "text-[15px] leading-[1.55]", spec: "15 / 23 · Geist · 400" },
    { name: "small", className: "text-[13.5px] leading-[1.45]", spec: "13.5px · Geist · 400" },
    { name: "label", className: "font-mono text-[10.5px] font-medium uppercase tracking-[0.1em]", spec: "10.5px · Geist Mono · +0.1em" },
  ],
  textSizes: [],
  radii: [
    { name: "tag", px: 0, className: "rounded-none" },
    { name: "control", px: 2, className: "rounded-[var(--ds-radius)]" },
    { name: "dialog", px: 3, className: "rounded-[var(--ds-radius-sheet)]" },
  ],
  elevation: [
    { name: "rule", token: "--ds-rule", usage: "Cards and rows: a hairline, no shadow" },
    { name: "float", token: "--ds-elev-float", usage: "Menus, selects and dialogs, the only things that cast a shadow" },
  ],
  palettes: [{ id: "default", label: "Folio", accent: "#d9442b", brand: "#1c1917" }],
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
      name: "Masthead",
      file: "masthead.tsx",
      description: "The top of a page: a vermilion kicker, a serif italic title, a standfirst and a full ink rule under it.",
    },
    {
      name: "Figure",
      file: "figure.tsx",
      description: "A headline number set like an annual report: a rule on top, the value in serif italic, the change in words. One emphasised figure per row.",
    },
  ],
};
