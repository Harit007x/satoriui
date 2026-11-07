/**
 * The design system generator: a handful of decisions in, a complete
 * Satori UI stylesheet out.
 *
 * The output has the same shape as Cueit and Skita (vocabulary, dark theme,
 * scale, utilities, base, cosmetic layer, block contract values, the shared
 * contract) so it plugs into the same shadcn/ui foundation and every block
 * renders in it. Pure functions, no DOM: the docs page uses it for the live
 * preview and the export, and a CLI could use it unchanged.
 */
import { contrast, css, ensureContrast, hexToOklch, type Oklch, WHITE } from "./color";

export type Neutral = "zinc" | "slate" | "stone" | "neutral" | "sage" | "mauve";
export type FontPairing = "geist" | "hanken" | "instrument" | "editorial" | "system";
export type LabelStyle = "mono-caps" | "caps" | "plain";
export type Density = "compact" | "default" | "spacious";
export type TypeScale = "small" | "default" | "large";
export type Elevation = "soft" | "flat";
export type Press = "shrink" | "nudge" | "none";
export type Ground = "tinted" | "white";

export type GeneratorConfig = {
  /** Lowercase; becomes the scope class `ds-<slug>` and the file name. */
  slug: string;
  name: string;
  accent: string;
  /** The one emphasised surface per view. Empty means "same as accent". */
  emphasis: string;
  neutral: Neutral;
  /** Corner radius of buttons and fields, in px. Cards and dialogs scale from it. */
  radius: number;
  squircle: boolean;
  fonts: FontPairing;
  labels: LabelStyle;
  scale: TypeScale;
  density: Density;
  elevation: Elevation;
  press: Press;
  ground: Ground;
};

export const DEFAULT_CONFIG: GeneratorConfig = {
  slug: "aurora",
  name: "Aurora",
  accent: "#4f46e5",
  emphasis: "#0f766e",
  neutral: "slate",
  radius: 8,
  squircle: false,
  fonts: "geist",
  labels: "caps",
  scale: "default",
  density: "default",
  elevation: "soft",
  press: "shrink",
  ground: "tinted",
};

/** Names a generated system may not take: existing systems and contract utilities. */
export const RESERVED_SLUGS = [
  "cueit", "skita", "folio", "shell", "shell-sidebar", "shell-panel", "shell-topbar", "nav-item", "mark", "text",
  "small", "title", "subtitle", "stat", "label", "meta", "link", "ink", "tile", "tile-emphasis", "well", "hover",
];

export function sanitizeSlug(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^[^a-z]+/, "")
    .replace(/-+/g, "-")
    .replace(/-$/, "")
    .slice(0, 24);
}

export function slugProblem(slug: string): string | null {
  if (!slug) return "Give the system a name that starts with a letter.";
  if (RESERVED_SLUGS.includes(slug)) return `“${slug}” is taken by an existing system or a block utility.`;
  return null;
}

/* -------------------------------------------------------------------------
   Choices
   ------------------------------------------------------------------------- */

const NEUTRALS: Record<Neutral, { c: number; h: number; label: string }> = {
  zinc: { c: 0.006, h: 286, label: "Zinc" },
  slate: { c: 0.022, h: 257, label: "Slate" },
  stone: { c: 0.008, h: 56, label: "Stone" },
  neutral: { c: 0, h: 0, label: "Neutral" },
  sage: { c: 0.014, h: 155, label: "Sage" },
  mauve: { c: 0.016, h: 320, label: "Mauve" },
};

export const NEUTRAL_OPTIONS = (Object.keys(NEUTRALS) as Neutral[]).map((id) => ({
  id,
  label: NEUTRALS[id].label,
  swatch: css({ l: 0.55, c: NEUTRALS[id].c * 3, h: NEUTRALS[id].h }),
}));

type Pairing = {
  label: string;
  body: string;
  title: string;
  mono: string;
  titleWeight: number;
  /** Titles a touch larger for faces that run small (a serif italic). */
  titleBoost: number;
  titleTracking: string;
  setup: string;
};

const PAIRINGS: Record<FontPairing, Pairing> = {
  geist: {
    label: "Geist",
    body: `var(--font-geist-sans, "Geist"), ui-sans-serif, system-ui, sans-serif`,
    title: `var(--font-geist-sans, "Geist"), ui-sans-serif, system-ui, sans-serif`,
    mono: `var(--font-geist-mono, "Geist Mono"), ui-monospace, SFMono-Regular, Menlo, monospace`,
    titleWeight: 600,
    titleBoost: 1,
    titleTracking: "-0.02em",
    setup: `import { Geist, Geist_Mono } from "next/font/google";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

<body className={\`\${sans.variable} \${mono.variable}\`}>`,
  },
  hanken: {
    label: "Hanken Grotesk",
    body: `var(--font-hanken-grotesk, "Hanken Grotesk"), ui-sans-serif, system-ui, sans-serif`,
    title: `var(--font-hanken-grotesk, "Hanken Grotesk"), ui-sans-serif, system-ui, sans-serif`,
    mono: `var(--font-jetbrains-mono, "JetBrains Mono"), ui-monospace, SFMono-Regular, Menlo, monospace`,
    titleWeight: 700,
    titleBoost: 1,
    titleTracking: "-0.02em",
    setup: `import { Hanken_Grotesk, JetBrains_Mono } from "next/font/google";

const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken-grotesk" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

<body className={\`\${sans.variable} \${mono.variable}\`}>`,
  },
  instrument: {
    label: "Instrument + Geist Mono",
    body: `var(--font-geist-mono, "Geist Mono"), ui-monospace, SFMono-Regular, Menlo, monospace`,
    title: `var(--font-instrument-sans, "Instrument Sans"), ui-sans-serif, system-ui, sans-serif`,
    mono: `var(--font-geist-mono, "Geist Mono"), ui-monospace, SFMono-Regular, Menlo, monospace`,
    titleWeight: 500,
    titleBoost: 1,
    titleTracking: "-0.01em",
    setup: `import { Geist_Mono, Instrument_Sans } from "next/font/google";

const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
const heading = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument-sans" });

<body className={\`\${mono.variable} \${heading.variable}\`}>`,
  },
  editorial: {
    label: "Editorial serif",
    body: `var(--font-geist-sans, "Geist"), ui-sans-serif, system-ui, sans-serif`,
    title: `var(--font-instrument-serif, "Instrument Serif"), ui-serif, Georgia, serif`,
    mono: `var(--font-geist-mono, "Geist Mono"), ui-monospace, SFMono-Regular, Menlo, monospace`,
    titleWeight: 400,
    titleBoost: 1.25,
    titleTracking: "-0.01em",
    setup: `import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-instrument-serif" });

<body className={\`\${sans.variable} \${mono.variable} \${serif.variable}\`}>`,
  },
  system: {
    label: "System UI",
    body: `ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`,
    title: `ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`,
    mono: `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`,
    titleWeight: 650,
    titleBoost: 1,
    titleTracking: "-0.015em",
    setup: `/* Nothing to load: every face comes from the operating system. */`,
  },
};

export const FONT_OPTIONS = (Object.keys(PAIRINGS) as FontPairing[]).map((id) => ({
  id,
  label: PAIRINGS[id].label,
  title: PAIRINGS[id].title,
  body: PAIRINGS[id].body,
}));

export function fontSetup(fonts: FontPairing): string {
  return PAIRINGS[fonts].setup;
}

const SCALE: Record<TypeScale, number> = { small: 0.92, default: 1, large: 1.08 };
const SPACING: Record<Density, string> = { compact: "0.225rem", default: "0.25rem", spacious: "0.275rem" };

/* -------------------------------------------------------------------------
   Derived values
   ------------------------------------------------------------------------- */

const px = (n: number) => `${+n.toFixed(2)}px`;

function ramp(neutral: Neutral) {
  const { c, h } = NEUTRALS[neutral];
  const step = (l: number, k: number) => ({ l, c: c * k, h });
  return {
    50: step(0.985, 0.25),
    100: step(0.967, 0.45),
    200: step(0.92, 0.7),
    300: step(0.87, 0.85),
    400: step(0.705, 1),
    500: step(0.552, 1),
    600: step(0.446, 1),
    700: step(0.37, 1),
    800: step(0.274, 0.9),
    900: step(0.21, 0.8),
    950: step(0.141, 0.6),
  };
}

/** A brand colour turned into the five roles a system needs, per theme. */
function roles(hex: string, ground: { light: Oklch; dark: Oklch }) {
  const base = hexToOklch(hex);
  const dark: Oklch = { l: 0.16, c: Math.min(base.c, 0.03), h: base.h };
  const onFill = (fill: Oklch) =>
    contrast(WHITE, fill) >= 4.5 || contrast(WHITE, fill) >= contrast(dark, fill) ? WHITE : dark;
  // A fill has to separate from the ground it sits on: near-white paint is
  // pushed darker in light mode, near-black paint is lifted in dark mode
  // (an ink-black brand becomes an off-white surface rather than vanishing).
  const lightFill = contrast(base, ground.light) < 1.35 ? { ...base, l: 0.3 } : base;
  const darkFill =
    contrast(base, ground.dark) < 1.6 ? { l: 0.93, c: Math.min(base.c, 0.02), h: base.h } : base;
  return {
    light: {
      fill: lightFill,
      hover: { ...lightFill, l: lightFill.l - 0.05 },
      onFill: onFill(lightFill),
      ink: ensureContrast(base, ground.light, 4.5, "darker"),
      tint: { l: 0.955, c: Math.min(base.c * 0.3, 0.04), h: base.h },
    },
    dark: {
      fill: darkFill,
      hover: { ...darkFill, l: darkFill.l + (darkFill.l > 0.8 ? -0.05 : 0.04) },
      onFill: onFill(darkFill),
      ink: ensureContrast({ ...base, l: Math.max(base.l, 0.7) }, ground.dark, 4.5, "lighter"),
      tint: { l: 0.29, c: Math.min(base.c * 0.45, 0.075), h: base.h },
    },
  };
}

/* -------------------------------------------------------------------------
   The stylesheet
   ------------------------------------------------------------------------- */

/**
 * Generates the full stylesheet. `contract` is the shared block-contract
 * section, copied verbatim from an existing system so the generated file
 * stays byte-identical to it there.
 */
export function generateStylesheet(config: GeneratorConfig, contract: string): string {
  return [header(config), vocabulary(config), utilities(), base(config), cosmetics(config), contractValues(config), contract, reducedMotion(config)].join("\n\n") + "\n";
}

/**
 * The parts of the stylesheet a browser can apply at runtime, for the live
 * preview. Tailwind directives (@utility) are left out; the docs build
 * already compiles the identical tint-* and contract utilities from the
 * shipped systems, and they read whatever --ds-* values the scope sets.
 */
export function generatePreviewCss(config: GeneratorConfig): string {
  return [vocabulary(config), base(config), cosmetics(config), contractValues(config)].join("\n\n");
}

function header(c: GeneratorConfig) {
  return `/* =========================================================================
   ${c.name.toUpperCase()} — a Satori UI design system
   =========================================================================
   Generated at satoriui.site/design-systems/generator. It is an ordinary
   Satori UI skin: edit any value below; nothing reads the generator again.

   HOW IT IS LAYERED
   The foundation is plain shadcn/ui. Nothing in components/ui is edited.
     1. The ${c.name} vocabulary as --ds-* custom properties, scoped to
        .ds-${c.slug}, plus a dark theme and the scale.
     2. A bridge onto shadcn's tokens (--primary, --border, --radius …).
     3. A cosmetic layer over each primitive, keyed by data-slot.
     4. The block contract, so every Satori UI block renders in ${c.name}.
   Sections are numbered as in every Satori UI system; 03 (palettes) and
   04 (Tailwind theme) are not needed here.

   SCOPE
   Put \`ds-${c.slug}\` on <html> to theme a whole app. To theme a subtree,
   put it on the subtree AND on anything that portals out of it
   (DialogContent, SelectContent, DropdownMenuContent, TooltipContent).
   Import this file at the top of globals.css, after tailwindcss.
   ========================================================================= */`;
}

function vocabulary(c: GeneratorConfig) {
  const S = `html.ds-${c.slug},\n.ds-${c.slug}`;
  // Dark yields to a nested `.light`, so a light box can sit inside a dark page.
  const DARK = ":where(.dark, .dark *):not(:where(.dark .light, .dark .light *))";
  const D = `html.ds-${c.slug}${DARK},\n.ds-${c.slug}${DARK}`;
  const n = ramp(c.neutral);
  const pairing = PAIRINGS[c.fonts];
  const k = SCALE[c.scale];
  const lightGround = WHITE;
  const darkGround = n[900];
  const accent = roles(c.accent, { light: lightGround, dark: darkGround });
  const emphasis = roles(c.emphasis || c.accent, { light: lightGround, dark: darkGround });
  const r = Math.max(0, c.radius);
  const shadows = c.elevation === "soft";

  const status = {
    success: { l: 0.62, c: 0.17, h: 150 },
    info: { l: 0.6, c: 0.16, h: 250 },
    warning: { l: 0.75, c: 0.16, h: 70 },
    danger: { l: 0.58, c: 0.22, h: 27 },
  };
  const statusLight = Object.entries(status)
    .map(([name, col]) => {
      const ink = ensureContrast({ ...col, l: Math.min(col.l, 0.52) }, { l: 0.96, c: 0.03, h: col.h }, 4.5, "darker");
      return `  --ds-${name}: ${css(col)};
  --ds-${name}-tint: color-mix(in oklab, var(--ds-${name}) 12%, transparent);
  --ds-${name}-on-tint: ${css(ink)};
  --ds-${name}-edge: color-mix(in oklab, var(--ds-${name}) 30%, transparent);`;
    })
    .join("\n");
  const statusDark = Object.entries(status)
    .map(([name, col]) => {
      const ink = ensureContrast({ ...col, l: Math.max(col.l, 0.78) }, n[900], 4.5, "lighter");
      return `  --ds-${name}-tint: color-mix(in oklab, var(--ds-${name}) 20%, transparent);
  --ds-${name}-on-tint: ${css(ink)};`;
    })
    .join("\n");

  return `/* -------------------------------------------------------------------------
   01  VOCABULARY — LIGHT
   ------------------------------------------------------------------------- */
${S} {
  /* Fonts */
  --ds-font-sans: ${pairing.body};
  --ds-font-title: ${pairing.title};
  --ds-font-mono: ${pairing.mono};

  /* Neutral ramp (${NEUTRALS[c.neutral].label}) */
${Object.entries(n)
  .map(([step, col]) => `  --ds-gray-${step}: ${css(col)};`)
  .join("\n")}

  /* Action. --ds-primary is the PAINT a button takes; --ds-ink is the same
     hue as TEXT, darkened until it passes AA on white. */
  --ds-primary: ${css(accent.light.fill)};
  --ds-primary-hover: ${css(accent.light.hover)};
  --ds-on-primary: ${css(accent.light.onFill)};
  --ds-primary-ink: ${css(accent.light.ink)};
  --ds-primary-tint: ${css(accent.light.tint)};

  /* Emphasis: the one surface per view that is allowed to shout. */
  --ds-brand: ${css(emphasis.light.fill)};
  --ds-on-brand: ${css(emphasis.light.onFill)};

  /* Status, as tints behind words */
${statusLight}

  /* Surfaces */
  --ds-bg-canvas: ${c.ground === "tinted" ? "var(--ds-gray-50)" : css(WHITE)};
  --ds-bg-surface: ${css(WHITE)};
  --ds-bg-muted: var(--ds-gray-100);
  --ds-bg-raised: ${css(WHITE)};

  /* Text */
  --ds-text-primary: var(--ds-gray-950);
  --ds-text-secondary: var(--ds-gray-700);
  --ds-text-muted: var(--ds-gray-500);

  /* Lines and focus */
  --ds-border: var(--ds-gray-200);
  --ds-input: var(--ds-gray-300);
  --ds-focus-ring: 0 0 0 3px color-mix(in oklab, var(--ds-primary) 28%, transparent);
  --ds-focus-ring-danger: 0 0 0 3px color-mix(in oklab, var(--ds-danger) 25%, transparent);
  --ds-scrim: rgb(0 0 0 / 0.45);

  /* Shape: buttons and fields at ${r}px; everything else scales from it. */
  --ds-corner: ${c.squircle ? "squircle" : "round"};
  --ds-radius-box: ${px(Math.min(r * 0.5, 6))};
  --ds-radius-sm: ${px(r * 0.6)};
  --ds-radius-md: ${px(r)};
  --ds-radius-lg: ${px(r * 1.5)};
  --ds-radius-xl: ${px(r * 2)};
  --ds-radius-pill: ${r === 0 ? "0px" : "999px"};

  /* Elevation (${c.elevation}) */
  --ds-elev-xs: ${shadows ? "0 1px 2px rgb(0 0 0 / 0.05)" : "none"};
  --ds-elev-card: ${shadows ? "0 1px 2px rgb(0 0 0 / 0.04), 0 4px 12px rgb(0 0 0 / 0.04)" : "none"};
  --ds-elev-md: 0 4px 6px -1px rgb(0 0 0 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.06);
  --ds-elev-lg: 0 10px 30px -6px rgb(0 0 0 / 0.18);

  /* Motion */
  --ds-ease: cubic-bezier(0.2, 0, 0, 1);
  --ds-dur-hover: 140ms;
  --ds-dur-press: 90ms;

  /* Type */
  --ds-text-size: ${px(14 * k)};
  --ds-text-leading: 1.55;
  --ds-small-size: ${px(13 * k)};
  --ds-small-leading: 1.45;

  /* ---- The shadcn bridge ------------------------------------------------ */
  --background: var(--ds-bg-canvas);
  --foreground: var(--ds-text-primary);
  --card: var(--ds-bg-surface);
  --card-foreground: var(--ds-text-primary);
  --popover: var(--ds-bg-raised);
  --popover-foreground: var(--ds-text-primary);
  --primary: var(--ds-primary);
  --primary-foreground: var(--ds-on-primary);
  --secondary: var(--ds-bg-muted);
  --secondary-foreground: var(--ds-text-primary);
  --muted: var(--ds-bg-muted);
  --muted-foreground: var(--ds-text-muted);
  --accent: var(--ds-bg-muted);
  --accent-foreground: var(--ds-text-primary);
  --destructive: var(--ds-danger);
  --border: var(--ds-border);
  --input: var(--ds-input);
  --ring: var(--ds-primary);
  --radius: var(--ds-radius-md);
  --chart-1: var(--ds-primary);
  --chart-2: var(--ds-brand);
  --chart-3: var(--ds-info);
  --chart-4: var(--ds-success);
  --chart-5: var(--ds-text-muted);
  --sidebar: var(--ds-bg-canvas);
  --sidebar-foreground: var(--ds-text-primary);
  --sidebar-primary: var(--ds-primary);
  --sidebar-primary-foreground: var(--ds-on-primary);
  --sidebar-accent: var(--ds-bg-muted);
  --sidebar-accent-foreground: var(--ds-text-primary);
  --sidebar-border: var(--ds-border);
  --sidebar-ring: var(--ds-primary);
${
  k !== 1 || c.density !== "default"
    ? `
  /* ---- Scale ---------------------------------------------------------------
     Tailwind's own variables, re-pointed inside the scope, so utilities and
     primitives grow or shrink together and a className still wins. */
${c.density !== "default" ? `  --spacing: ${SPACING[c.density]};\n` : ""}${
        k !== 1
          ? [
              ["xs", 0.75],
              ["sm", 0.875],
              ["base", 1],
              ["lg", 1.125],
              ["xl", 1.25],
              ["2xl", 1.5],
            ]
              .map(([name, rem]) => `  --text-${name}: ${+((rem as number) * k).toFixed(4)}rem;`)
              .join("\n") + "\n"
          : ""
      }`
    : ""
}
  /* ---- Base typography on the scope ------------------------------------ */
  font-family: var(--ds-font-sans);
  font-size: var(--ds-text-size);
  line-height: var(--ds-text-leading);
  color: var(--ds-text-primary);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* -------------------------------------------------------------------------
   02  VOCABULARY — DARK
   Honours the host's \`.dark\`. Surfaces step up as they come forward; the
   ink lightens until it passes AA on the dark surface.
   ------------------------------------------------------------------------- */
${D} {
  --ds-primary: ${css(accent.dark.fill)};
  --ds-on-primary: ${css(accent.dark.onFill)};
  --ds-brand: ${css(emphasis.dark.fill)};
  --ds-on-brand: ${css(emphasis.dark.onFill)};
  --ds-primary-hover: ${css(accent.dark.hover)};
  --ds-primary-ink: ${css(accent.dark.ink)};
  --ds-primary-tint: ${css(accent.dark.tint)};
${statusDark}

  --ds-bg-canvas: var(--ds-gray-950);
  --ds-bg-surface: var(--ds-gray-900);
  --ds-bg-muted: var(--ds-gray-800);
  --ds-bg-raised: var(--ds-gray-900);

  --ds-text-primary: var(--ds-gray-50);
  --ds-text-secondary: var(--ds-gray-200);
  --ds-text-muted: var(--ds-gray-400);

  --ds-border: oklch(1 0 0 / 10%);
  --ds-input: oklch(1 0 0 / 16%);
  --ds-scrim: rgb(0 0 0 / 0.65);
  --ds-focus-ring: 0 0 0 3px color-mix(in oklab, var(--ds-primary-ink) 35%, transparent);

  --ds-elev-xs: ${shadows ? "0 1px 2px rgb(0 0 0 / 0.4)" : "none"};
  --ds-elev-card: ${shadows ? "0 1px 2px rgb(0 0 0 / 0.35), 0 4px 12px rgb(0 0 0 / 0.3)" : "none"};
  --ds-elev-md: 0 4px 12px rgb(0 0 0 / 0.5);
  --ds-elev-lg: 0 16px 40px rgb(0 0 0 / 0.6);
}`;
}

function utilities() {
  return `/* -------------------------------------------------------------------------
   05  UTILITIES
   Status tints for the shadcn Badge: \`<Badge variant="outline"
   className="tint-success">\`. Defined identically in every Satori UI
   system, so markup moves between them.
   ------------------------------------------------------------------------- */
@utility tint-success {
  background-color: var(--ds-success-tint);
  color: var(--ds-success-on-tint);
  border-color: var(--ds-success-edge);
}
@utility tint-info {
  background-color: var(--ds-info-tint);
  color: var(--ds-info-on-tint);
  border-color: var(--ds-info-edge);
}
@utility tint-warning {
  background-color: var(--ds-warning-tint);
  color: var(--ds-warning-on-tint);
  border-color: var(--ds-warning-edge);
}
@utility tint-danger {
  background-color: var(--ds-danger-tint);
  color: var(--ds-danger-on-tint);
  border-color: var(--ds-danger-edge);
}`;
}

function base(c: GeneratorConfig) {
  const s = `.ds-${c.slug}`;
  return `/* -------------------------------------------------------------------------
   06  BASE BEHAVIOUR INSIDE THE SCOPE
   ------------------------------------------------------------------------- */
${s} :is(code, kbd, pre, samp) {
  font-family: var(--ds-font-mono);
}
${s} ::selection {
  background-color: color-mix(in oklab, var(--ds-primary) 25%, transparent);
}
${s} :is(input, textarea)::placeholder {
  color: var(--ds-text-muted);
}
${s} table {
  font-variant-numeric: tabular-nums;
}
:where(${s}, ${s} *):focus-visible {
  outline: none;
  box-shadow: var(--ds-focus-ring);
}`;
}

function cosmetics(c: GeneratorConfig) {
  const W = `:where(.ds-${c.slug}, .ds-${c.slug} *)`;
  const label = labelSpec(c);
  const press =
    c.press === "shrink"
      ? `[data-slot="button"]${W}:active:not(:disabled) {\n  transform: scale(0.97);\n}`
      : c.press === "nudge"
        ? `[data-slot="button"]${W}:active:not(:disabled, [aria-haspopup]) {\n  translate: 0 1px;\n}`
        : "";
  return `/* -------------------------------------------------------------------------
   07  COSMETIC LAYER — the shadcn primitives, by data-slot
   Unlayered on purpose so it beats the classes the primitives carry. It sets
   skin only (colour, border, radius, shadow, type, motion), never padding,
   gap or width, so a className you pass still controls layout.
   ------------------------------------------------------------------------- */
[data-slot="button"]${W} {
  border-radius: var(--ds-radius-md);
  corner-shape: var(--ds-corner);
  font-weight: 500;
  box-shadow: none;
  transition:
    background-color var(--ds-dur-hover) var(--ds-ease),
    border-color var(--ds-dur-hover) var(--ds-ease),
    color var(--ds-dur-hover) var(--ds-ease),
    transform var(--ds-dur-press) var(--ds-ease),
    translate var(--ds-dur-press) var(--ds-ease);
}
${press}
[data-slot="button"][data-variant="default"]${W}:hover {
  background-color: var(--ds-primary-hover);
}
[data-slot="button"][data-variant="outline"]${W} {
  border-color: var(--ds-input);
  background-color: var(--ds-bg-surface);
}
[data-slot="button"][data-variant="outline"]${W}:hover,
[data-slot="button"][data-variant="ghost"]${W}:hover {
  background-color: var(--ds-bg-muted);
  color: var(--ds-text-primary);
}
[data-slot="button"][data-variant="link"]${W} {
  color: var(--ds-primary-ink);
}
[data-slot="button"][data-variant="destructive"]${W}:focus-visible {
  box-shadow: var(--ds-focus-ring-danger);
}

[data-slot="badge"]${W} {
  border-radius: var(--ds-radius-sm);
  corner-shape: var(--ds-corner);
}
[data-slot="badge"][data-variant="default"]${W} {
  border-color: transparent;
  background-color: var(--ds-primary-tint);
  color: var(--ds-primary-ink);
}
[data-slot="badge"][data-variant="outline"]${W}:not([class*="tint-"]) {
  border-color: var(--ds-border);
  color: var(--ds-text-muted);
}

[data-slot="card"]${W} {
  border-radius: var(--ds-radius-lg);
  corner-shape: var(--ds-corner);
  border-color: var(--ds-border);
  box-shadow: var(--ds-elev-card);
}
[data-slot="card-title"]${W} {
  font-family: var(--ds-font-title);
  font-weight: ${PAIRINGS[c.fonts].titleWeight >= 600 ? 600 : PAIRINGS[c.fonts].titleWeight};
  font-size: ${px(17 * SCALE[c.scale] * PAIRINGS[c.fonts].titleBoost)};
  line-height: 1.3;
  letter-spacing: ${PAIRINGS[c.fonts].titleTracking};
}
[data-slot="card-description"]${W} {
  font-size: var(--ds-small-size);
  line-height: var(--ds-small-leading);
}

:is([data-slot="input"], [data-slot="textarea"], [data-slot="select-trigger"])${W} {
  border-radius: var(--ds-radius-md);
  corner-shape: var(--ds-corner);
  border-color: var(--ds-input);
  background-color: var(--ds-bg-surface);
  box-shadow: none;
  transition:
    border-color var(--ds-dur-hover) var(--ds-ease),
    box-shadow var(--ds-dur-hover) var(--ds-ease);
}
:is([data-slot="input"], [data-slot="textarea"], [data-slot="select-trigger"])${W}:focus-visible {
  border-color: var(--ds-primary);
  box-shadow: var(--ds-focus-ring);
}
:is([data-slot="input"], [data-slot="textarea"], [data-slot="select-trigger"])${W}[aria-invalid="true"] {
  border-color: var(--ds-danger);
  box-shadow: var(--ds-focus-ring-danger);
}
[data-slot="label"]${W} {
  font-weight: 500;
}

[data-slot="checkbox"]${W} {
  border-radius: var(--ds-radius-box);
  corner-shape: var(--ds-corner);
  border-color: var(--ds-input);
  box-shadow: none;
}
[data-slot="checkbox"]${W}:is([data-state="checked"], [data-state="indeterminate"]),
[data-slot="radio-group-item"][data-state="checked"]${W} {
  border-color: var(--ds-primary);
  background-color: var(--ds-primary);
  color: var(--ds-on-primary);
}
[data-slot="radio-group-item"]${W} {
  border-color: var(--ds-input);
  box-shadow: none;
}
[data-slot="radio-group-item"][data-state="checked"]${W} svg {
  fill: var(--ds-on-primary);
  color: var(--ds-on-primary);
  width: 6px;
  height: 6px;
}
[data-slot="switch"]${W} {
  box-shadow: none;
}
[data-slot="switch"][data-state="checked"]${W} {
  background-color: var(--ds-primary);
}

[data-slot="tabs-list"][data-variant="default"]${W} {
  border-radius: calc(var(--ds-radius-md) + 2px);
  corner-shape: var(--ds-corner);
  background-color: var(--ds-bg-muted);
}
[data-slot="tabs-trigger"]${W} {
  border-radius: var(--ds-radius-md);
  corner-shape: var(--ds-corner);
  font-weight: 500;
}
[data-slot="tabs-list"][data-variant="default"] [data-slot="tabs-trigger"][data-state="active"]${W} {
  background-color: var(--ds-bg-surface);
  color: var(--ds-text-primary);
  box-shadow: var(--ds-elev-xs);
}
[data-slot="tabs-list"][data-variant="line"] [data-slot="tabs-trigger"]${W}::after {
  background-color: var(--ds-primary-ink);
}

:is([data-slot="select-content"], [data-slot="dropdown-menu-content"], [data-slot="dropdown-menu-sub-content"])${W} {
  border-radius: var(--ds-radius-lg);
  corner-shape: var(--ds-corner);
  border-color: var(--ds-border);
  background-color: var(--ds-bg-raised);
  box-shadow: var(--ds-elev-md);
}
:is([data-slot="select-item"], [data-slot="dropdown-menu-item"], [data-slot="dropdown-menu-checkbox-item"], [data-slot="dropdown-menu-radio-item"])${W} {
  border-radius: var(--ds-radius-sm);
}
:is([data-slot="select-item"], [data-slot="dropdown-menu-item"], [data-slot="dropdown-menu-checkbox-item"], [data-slot="dropdown-menu-radio-item"])${W}:is(:focus, [data-highlighted]) {
  background-color: var(--ds-bg-muted);
  color: var(--ds-text-primary);
}
:is([data-slot="select-label"], [data-slot="dropdown-menu-label"])${W} {
${label}
}
[data-slot="tooltip-content"]${W} {
  border-radius: var(--ds-radius-sm);
  background-color: var(--ds-text-primary);
  color: var(--ds-bg-surface);
}
[data-slot="tooltip-content"]${W} > svg {
  background-color: var(--ds-text-primary);
  fill: var(--ds-text-primary);
}
[data-slot="dialog-content"]${W} {
  border-radius: var(--ds-radius-xl);
  corner-shape: var(--ds-corner);
  border-color: var(--ds-border);
  background-color: var(--ds-bg-raised);
  box-shadow: var(--ds-elev-lg);
}
[data-slot="dialog-overlay"]${W} {
  background-color: var(--ds-scrim);
}
[data-slot="dialog-title"]${W} {
  font-family: var(--ds-font-title);
  font-weight: ${PAIRINGS[c.fonts].titleWeight >= 600 ? 600 : PAIRINGS[c.fonts].titleWeight};
}

[data-slot="table-head"]${W} {
${label}
}
[data-slot="table-row"]${W} {
  border-color: var(--ds-border);
  transition: background-color var(--ds-dur-hover) var(--ds-ease);
}
[data-slot="table-row"]${W}:hover {
  background-color: color-mix(in oklab, var(--ds-bg-muted) 60%, transparent);
}
[data-slot="table-row"][data-state="selected"]${W} {
  background-color: var(--ds-primary-tint);
}

[data-slot="skeleton"]${W} {
  border-radius: var(--ds-radius-md);
  background-color: var(--ds-bg-muted);
}
[data-slot="progress"]${W} {
  height: 6px;
  border-radius: var(--ds-radius-pill);
  background-color: var(--ds-bg-muted);
}
[data-slot="progress-indicator"]${W} {
  background-color: var(--ds-primary);
}
[data-slot="alert"]${W} {
  border-radius: var(--ds-radius-lg);
  corner-shape: var(--ds-corner);
  border-color: var(--ds-border);
  background-color: var(--ds-bg-surface);
}
[data-slot="kbd"]${W} {
  border-radius: var(--ds-radius-box);
  background-color: var(--ds-bg-muted);
  font-family: var(--ds-font-mono);
  color: var(--ds-text-muted);
}
[data-slot="avatar-fallback"]${W} {
  background-color: var(--ds-bg-muted);
  color: var(--ds-text-muted);
  font-weight: 500;
}
[data-slot="separator"]${W} {
  background-color: var(--ds-border);
}`;
}

function labelSpec(c: GeneratorConfig) {
  const k = SCALE[c.scale];
  if (c.labels === "plain") {
    return `  font-family: var(--ds-font-sans);
  font-size: ${px(12 * k)};
  font-weight: 500;
  letter-spacing: 0;
  text-transform: none;
  color: var(--ds-text-muted);`;
  }
  return `  font-family: ${c.labels === "mono-caps" ? "var(--ds-font-mono)" : "var(--ds-font-sans)"};
  font-size: ${px(11 * k)};
  font-weight: 500;
  letter-spacing: ${c.labels === "mono-caps" ? "0.08em" : "0.06em"};
  text-transform: uppercase;
  color: var(--ds-text-muted);`;
}

function contractValues(c: GeneratorConfig) {
  const k = SCALE[c.scale];
  const p = PAIRINGS[c.fonts];
  const tinted = c.ground === "tinted";
  return `/* -------------------------------------------------------------------------
   08  BLOCK CONTRACT VALUES
   What the shared ds-* utilities in section 09 read, in ${c.name}'s terms.
   ------------------------------------------------------------------------- */
html.ds-${c.slug},
.ds-${c.slug} {
  --ds-ink: var(--ds-primary-ink);
  --ds-ink-tint: var(--ds-primary-tint);
  --ds-emphasis: var(--ds-brand);
  --ds-on-emphasis: var(--ds-on-brand);
  --ds-emphasis-shadow: var(--ds-elev-card);
  --ds-quiet-fill: var(--ds-bg-muted);

  --ds-shell-canvas: var(--ds-bg-canvas);
  --ds-shell-panel: ${tinted ? "var(--ds-bg-canvas)" : "var(--ds-bg-surface)"};
  --ds-shell-edge: var(--ds-border);
  --ds-shell-radius: var(--ds-radius-xl);
  --ds-shell-inset: 0px;
  --ds-panel-radius: 0px;
  --ds-panel-ring: none;
  --ds-sidebar-bg: ${tinted ? "transparent" : "var(--ds-gray-50)"};
  --ds-sidebar-blur: none;
  --ds-sidebar-edge: var(--ds-border);
  --ds-topbar-bg: ${tinted ? "var(--ds-bg-surface)" : "transparent"};
  --ds-topbar-blur: none;
  --ds-nav-active-bg: var(--ds-primary-tint);
  --ds-nav-active-edge: transparent;
  --ds-nav-active-fg: var(--ds-primary-ink);
  --ds-nav-size: var(--ds-small-size);

  --ds-r-control: var(--ds-radius-md);
  --ds-r-surface: var(--ds-radius-lg);
  --ds-surface-edge: var(--ds-border);
  --ds-surface-shadow: var(--ds-elev-card);

  --ds-title-font: var(--ds-font-title);
  --ds-title-size: ${px(24 * k * p.titleBoost)};
  --ds-title-leading: 1.2;
  --ds-title-tracking: ${p.titleTracking};
  --ds-title-weight: ${p.titleWeight};
  --ds-subtitle-size: var(--ds-text-size);
  --ds-subtitle-leading: var(--ds-text-leading);
  --ds-stat-font: var(--ds-font-title);
  --ds-stat-size: ${px(28 * k * p.titleBoost)};
  --ds-stat-leading: 1.15;
  --ds-stat-tracking: ${p.titleTracking};
  --ds-stat-weight: ${p.titleWeight};
  --ds-label-font: ${c.labels === "mono-caps" ? "var(--ds-font-mono)" : "var(--ds-font-sans)"};
  --ds-label-size: ${px((c.labels === "plain" ? 12 : 11) * k)};
  --ds-label-leading: 1.35;
  --ds-label-tracking: ${c.labels === "mono-caps" ? "0.08em" : c.labels === "caps" ? "0.06em" : "0"};
  --ds-label-weight: 500;
  --ds-label-case: ${c.labels === "plain" ? "none" : "uppercase"};
  --ds-label-color: var(--ds-text-muted);
  --ds-meta-font: ${c.labels === "mono-caps" || c.fonts === "instrument" ? "var(--ds-font-mono)" : "var(--ds-font-sans)"};
  --ds-meta-size: ${px(12 * k)};
  --ds-meta-tracking: 0;
  --ds-meta-color: var(--ds-text-muted);
}`;
}

function reducedMotion(c: GeneratorConfig) {
  return `@media (prefers-reduced-motion: reduce) {
  .ds-${c.slug} *,
  .ds-${c.slug} *::before,
  .ds-${c.slug} *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}`;
}

/* -------------------------------------------------------------------------
   Sharing a configuration
   ------------------------------------------------------------------------- */

const KEYS: (keyof GeneratorConfig)[] = [
  "slug", "name", "accent", "emphasis", "neutral", "radius", "squircle", "fonts",
  "labels", "scale", "density", "elevation", "press", "ground",
];

/** A compact, URL-safe encoding of a config, for share links. */
export function encodeConfig(config: GeneratorConfig): string {
  return new URLSearchParams(KEYS.map((k) => [k, String(config[k])])).toString();
}

/** Reads a share link back, keeping defaults for anything missing or invalid. */
export function decodeConfig(query: string): GeneratorConfig {
  const p = new URLSearchParams(query.replace(/^[#?]/, ""));
  const pick = <T extends string>(key: string, allowed: readonly T[], fallback: T): T =>
    allowed.includes(p.get(key) as T) ? (p.get(key) as T) : fallback;
  const hex = (key: string, fallback: string) => {
    const v = p.get(key);
    return v !== null && (/^#[0-9a-f]{6}$/i.test(v) || v === "") ? v : fallback;
  };
  const d = DEFAULT_CONFIG;
  const slug = sanitizeSlug(p.get("slug") ?? d.slug);
  return {
    slug: slugProblem(slug) ? d.slug : slug,
    name: (p.get("name") ?? d.name).slice(0, 32) || d.name,
    accent: hex("accent", d.accent) || d.accent,
    emphasis: hex("emphasis", d.emphasis),
    neutral: pick("neutral", Object.keys(NEUTRALS) as Neutral[], d.neutral),
    radius: Math.min(24, Math.max(0, Number(p.get("radius") ?? d.radius) || 0)),
    squircle: p.has("squircle") ? p.get("squircle") === "true" : d.squircle,
    fonts: pick("fonts", Object.keys(PAIRINGS) as FontPairing[], d.fonts),
    labels: pick("labels", ["mono-caps", "caps", "plain"] as const, d.labels),
    scale: pick("scale", ["small", "default", "large"] as const, d.scale),
    density: pick("density", ["compact", "default", "spacious"] as const, d.density),
    elevation: pick("elevation", ["soft", "flat"] as const, d.elevation),
    press: pick("press", ["shrink", "nudge", "none"] as const, d.press),
    ground: pick("ground", ["tinted", "white"] as const, d.ground),
  };
}
