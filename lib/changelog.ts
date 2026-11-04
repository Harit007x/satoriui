/**
 * The public changelog, newest first. It feeds /changelog and its RSS feed at
 * /changelog/rss.xml. Add an entry whenever something ships, and bump the
 * component's `updated` date in lib/component-dates.ts.
 */
export type ChangeKind = "new" | "improved" | "fixed";

export type Change = {
  kind: ChangeKind;
  text: string;
  /** Registry names this change touches; they link to their docs pages. */
  components?: string[];
};

export type ChangelogEntry = {
  /** ISO date, YYYY-MM-DD. */
  date: string;
  /** Distinguishes two entries on the same day; with the date, the anchor and RSS guid. */
  slug: string;
  title: string;
  summary: string;
  changes: Change[];
};

export const CHANGELOG: ChangelogEntry[] = [
  {
    date: "2026-11-05",
    slug: "production-grade",
    title: "Production-grade components",
    summary:
      "Every component now takes the props you would expect from a library, respects reduced motion, and is covered by accessibility tests that run on every push.",
    changes: [
      {
        kind: "new",
        text: "A reducedMotion prop on every animated component. It follows the visitor's device setting by default, and a Reduced motion button on each preview shows the calm version.",
        components: [
          "beacon-badge",
          "blur-reveal",
          "cyberpunk-button",
          "encoded-reveal",
          "flip-clock",
          "fluid-shader",
          "keyboard",
          "kinetic-grid",
          "pro-button",
          "repelling-grid",
          "shimmer-text",
          "slide-up-reveal",
          "sphere-shader",
          "typewriter-loop",
        ],
      },
      {
        kind: "improved",
        text: "Cyberpunk Button and Pro Button accept every native button prop: onClick, type, disabled, children and the rest. Both gained a visible focus ring, and Cyberpunk Button opens on keyboard focus.",
        components: ["cyberpunk-button", "pro-button"],
      },
      {
        kind: "improved",
        text: "Keyboard UI is responsive and reads as one labelled image to screen readers.",
        components: ["keyboard"],
      },
      {
        kind: "fixed",
        text: "Flip Clock no longer reads the time aloud every second. It is a quiet timer, and works outside Next.js.",
        components: ["flip-clock"],
      },
      {
        kind: "fixed",
        text: "Beacon Badge's dot keeps its colour in dark mode. The prop is now spelled beaconColor; beconColor still works.",
        components: ["beacon-badge"],
      },
      {
        kind: "fixed",
        text: "Fluid Shader no longer rebuilds its WebGL program every time its parent re-renders.",
        components: ["fluid-shader"],
      },
      {
        kind: "fixed",
        text: "Shimmer Text's spread prop now sets the width of the bright band.",
        components: ["shimmer-text"],
      },
      {
        kind: "fixed",
        text: "Typewriter Loop handles an empty word list, and its props are now leadText and leadTextClassName (the old names still work).",
        components: ["typewriter-loop"],
      },
      {
        kind: "fixed",
        text: "Scroll Tracker, Encoded Reveal, Slide Up Reveal and Sphere Shader were cleaned up to follow React's rules, with no change to how they look.",
        components: ["scroll-tracker", "encoded-reveal", "slide-up-reveal", "sphere-shader"],
      },
      {
        kind: "new",
        text: "An agent skill for Claude Code, Cursor and other coding agents: npx skills add Harit007x/satoriui --skill satoriui.",
      },
    ],
  },
  {
    date: "2026-11-05",
    slug: "design-systems",
    title: "Design systems and the MCP server",
    summary:
      "Complete design systems that re-skin shadcn/ui, a rebuilt documentation site, and an MCP server so AI assistants can search and install components.",
    changes: [
      {
        kind: "new",
        text: "The Cueit and Skita design systems: tokens, fonts and component styles installed with one command.",
      },
      {
        kind: "new",
        text: "An MCP server at satoriui.site/mcp for Claude, Cursor and VS Code, and llms.txt for language models.",
      },
      {
        kind: "improved",
        text: "New documentation: search, install commands for every package manager, usage snippets and the full source on every page.",
      },
    ],
  },
  {
    date: "2026-04-27",
    slug: "lighter-shaders",
    title: "Lighter shaders",
    summary: "The shaders render faster on low-powered machines.",
    changes: [
      {
        kind: "improved",
        text: "Fluid Shader and Sphere Shader do less work per frame.",
        components: ["fluid-shader", "sphere-shader"],
      },
    ],
  },
  {
    date: "2026-04-25",
    slug: "beacon-badge",
    title: "Beacon Badge",
    summary: "A status badge with a pulsing beacon and a letter-by-letter reveal.",
    changes: [
      { kind: "new", text: "Beacon Badge.", components: ["beacon-badge"] },
      { kind: "fixed", text: "Pro Button keeps a steady width.", components: ["pro-button"] },
      { kind: "improved", text: "Blur Reveal animates with Motion.", components: ["blur-reveal"] },
    ],
  },
  {
    date: "2026-04-15",
    slug: "kinetic-grid-update",
    title: "Kinetic Grid in the registry",
    summary: "Kinetic Grid can be installed with the shadcn CLI.",
    changes: [
      {
        kind: "improved",
        text: "Kinetic Grid was reworked and added to the registry.",
        components: ["kinetic-grid"],
      },
    ],
  },
  {
    date: "2026-03-10",
    slug: "grids-and-shaders",
    title: "Repelling Grid and Sphere Shader",
    summary: "An interactive dot grid and a WebGL sphere.",
    changes: [
      { kind: "new", text: "Repelling Grid.", components: ["repelling-grid"] },
      { kind: "new", text: "Sphere Shader.", components: ["sphere-shader"] },
    ],
  },
  {
    date: "2026-03-07",
    slug: "shimmer-text",
    title: "Shimmer Text",
    summary: "A light sweep across text, plus responsive layouts for older components.",
    changes: [
      { kind: "new", text: "Shimmer Text.", components: ["shimmer-text"] },
      {
        kind: "improved",
        text: "Keyboard UI and Typewriter Loop adapt to their container.",
        components: ["keyboard", "typewriter-loop"],
      },
    ],
  },
  {
    date: "2026-03-06",
    slug: "text-reveals",
    title: "Text reveals and Fluid Shader",
    summary: "Three ways to bring in a headline, and a flowing WebGL background.",
    changes: [
      {
        kind: "new",
        text: "Blur Reveal, Encoded Reveal and Slide Up Reveal.",
        components: ["blur-reveal", "encoded-reveal", "slide-up-reveal"],
      },
      { kind: "new", text: "Fluid Shader.", components: ["fluid-shader"] },
    ],
  },
  {
    date: "2026-03-01",
    slug: "kinetic-grid",
    title: "Kinetic Grid",
    summary: "A grid background that ripples where you click.",
    changes: [{ kind: "new", text: "Kinetic Grid.", components: ["kinetic-grid"] }],
  },
  {
    date: "2026-02-26",
    slug: "cyberpunk-flip-clock",
    title: "Cyberpunk Button and Flip Clock",
    summary: "A glitching call-to-action and a split-flap clock.",
    changes: [
      { kind: "new", text: "Cyberpunk Button.", components: ["cyberpunk-button"] },
      { kind: "new", text: "Flip Clock.", components: ["flip-clock"] },
    ],
  },
  {
    date: "2026-02-13",
    slug: "typewriter-pro-button",
    title: "Typewriter Loop and Pro Button",
    summary: "Cycling headline words and a pixel-arrow button.",
    changes: [
      { kind: "new", text: "Typewriter Loop.", components: ["typewriter-loop"] },
      { kind: "new", text: "Pro Button, in three sizes and several colours.", components: ["pro-button"] },
    ],
  },
  {
    date: "2026-01-30",
    slug: "scroll-tracker",
    title: "Scroll Tracker",
    summary: "A reading-progress bar for any page or scroll container.",
    changes: [{ kind: "new", text: "Scroll Tracker.", components: ["scroll-tracker"] }],
  },
  {
    date: "2026-01-27",
    slug: "security-card",
    title: "Security Card",
    summary: "A feature card with a layered shield illustration.",
    changes: [{ kind: "new", text: "Security Card.", components: ["security-card"] }],
  },
  {
    date: "2026-01-23",
    slug: "keyboard",
    title: "Keyboard UI",
    summary: "The first Satori UI component: a keyboard that types out your text.",
    changes: [{ kind: "new", text: "Keyboard UI.", components: ["keyboard"] }],
  },
];

export const entryId = (entry: ChangelogEntry) => `${entry.date}-${entry.slug}`;
