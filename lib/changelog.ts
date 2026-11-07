/**
 * The public changelog, newest first. It feeds /changelog and its RSS feed at
 * /changelog/rss.xml. Add an entry whenever something ships, and bump the
 * component's `updated` date in lib/component-dates.ts.
 */
export type ChangeKind = "new" | "improved" | "changed" | "fixed" | "removed";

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
    date: "2026-11-06",
    slug: "one-set-of-props",
    title: "One set of props",
    summary:
      "Every component now uses the same prop names for content, colour, timing and size, so what you learn on one works on the rest. Some props were renamed: if you installed a component earlier, the list below shows what to change.",
    changes: [
      {
        kind: "changed",
        text: "Content is children everywhere. Pro Button's text, Cyberpunk Button's buttonText and Beacon Badge's label are now children. Typewriter Loop's leadText is children, and morphingText is words.",
        components: ["pro-button", "cyberpunk-button", "beacon-badge", "typewriter-loop"],
      },
      {
        kind: "changed",
        text: "Colours are any CSS colour, including theme variables such as var(--primary), set with color, plus accentColor, pixelColor or backgroundColor for a second one. This replaces Pro Button's and Cyberpunk Button's named colours (buttonColor is now color), Beacon Badge's beaconColor, Typewriter Loop's staticColor (pass a list to keep cycling), Scroll Tracker's trackerColor class and Fluid Shader's color1, color2 and number arrays.",
        components: ["pro-button", "cyberpunk-button", "beacon-badge", "typewriter-loop", "scroll-tracker", "fluid-shader"],
      },
      {
        kind: "changed",
        text: "Components follow the surrounding text colour instead of switching modes. Kinetic Grid drops colorScheme and globalColor and Repelling Grid draws in currentColor; both are transparent, so set the background with className. Beacon Badge drops staticTheme, and Shimmer Text drops variant: set its colour with a text class. Typewriter Loop drops darkGradientBackgroundLock, as its highlight now suits both themes.",
        components: ["kinetic-grid", "repelling-grid", "beacon-badge", "shimmer-text", "typewriter-loop"],
      },
      {
        kind: "changed",
        text: "Timing is in seconds, as delay, duration and stagger. Blur Reveal's speedReveal and speedSegment are stagger and duration, Beacon Badge's speedReveal is stagger, Encoded Reveal's speed is duration, Slide Up Reveal's and Typewriter Loop's transition is duration, and Typewriter Loop's interval is in seconds.",
        components: ["blur-reveal", "beacon-badge", "encoded-reveal", "slide-up-reveal", "typewriter-loop"],
      },
      {
        kind: "changed",
        text: "Slide Up Reveal plays with trigger, like Blur Reveal, instead of autoStart and a ref; its callbacks are onAnimationStart and onAnimationComplete, and wordClass and charClass end in ClassName. Typewriter Loop's class props are wordClassName and highlightClassName. Keyboard types its text prop instead of keyAnimationToggle with animatedString. Beacon Badge's border is radius and beaconPulses is pulse. Scroll Tracker's targetContainer is container.",
        components: ["slide-up-reveal", "typewriter-loop", "keyboard", "beacon-badge", "scroll-tracker"],
      },
      {
        kind: "improved",
        text: "Every component passes className, style, id, aria and data attributes, event handlers and ref to its root element, and has a default export named after its file.",
      },
      {
        kind: "improved",
        text: "No full-screen defaults: Kinetic Grid, Repelling Grid and Sphere Shader take their height from className, and Typewriter Loop takes its size, weight and colour from the surrounding text.",
        components: ["kinetic-grid", "repelling-grid", "sphere-shader", "typewriter-loop"],
      },
      {
        kind: "fixed",
        text: "Flip Clock shows the visitor's time from the first frame, instead of the time the page was built.",
        components: ["flip-clock"],
      },
    ],
  },
  {
    date: "2026-11-06",
    slug: "props-and-examples",
    title: "Props tables and examples",
    summary: "Every component page now lists its props and shows the component in real layouts.",
    changes: [
      {
        kind: "new",
        text: "A Props section on every component page: each prop with its type, default and what it does, read straight from the source so it always matches.",
      },
      {
        kind: "new",
        text: "Examples on every component page, such as a pricing card, a launch countdown, an assistant loading line and a scrolling panel, each with code you can copy.",
      },
      {
        kind: "improved",
        text: "Every prop has a description in the source, so your editor shows it once the component is installed.",
      },
      {
        kind: "fixed",
        text: "Encoded Reveal takes the size of the text around it, so it works at heading sizes.",
        components: ["encoded-reveal"],
      },
      {
        kind: "improved",
        text: "Typewriter Loop has a fluidWidth prop. Set it to false and the line keeps room for the longest word, so in a centred layout the lead text holds still while the word animates.",
        components: ["typewriter-loop"],
      },
    ],
  },
  {
    date: "2026-11-06",
    slug: "clean-up",
    title: "Clean-up",
    summary: "Old prop aliases are gone, and a few defaults and labels now say what they mean.",
    changes: [
      {
        kind: "removed",
        text: "Beacon Badge no longer accepts the misspelt beconColor and beconPulses props. Use color and pulse.",
        components: ["beacon-badge"],
      },
      {
        kind: "removed",
        text: "Typewriter Loop no longer accepts LeadText and LeadTextClassName. Pass the lead text as children.",
        components: ["typewriter-loop"],
      },
      {
        kind: "fixed",
        text: "Keyboard UI labels its command keys cmd.",
        components: ["keyboard"],
      },
      {
        kind: "fixed",
        text: "Beacon Badge's default label is a neutral “Now in beta” instead of a component count.",
        components: ["beacon-badge"],
      },
    ],
  },
  {
    date: "2026-11-06",
    slug: "landing-blocks",
    title: "Landing page blocks",
    summary:
      "Six blocks for a landing page, from hero to footer, that render in every design system and bring Satori UI motion with them in the system's own colours.",
    changes: [
      {
        kind: "new",
        text: "Hero, Logo cloud, Features, Testimonials, Call to action and Footer blocks, under Design systems → Blocks → Landing page. Like the other blocks, each one takes the look of Cueit, Skita, Folio or a generated system.",
        components: ["kinetic-grid", "blur-reveal", "slide-up-reveal"],
      },
      {
        kind: "improved",
        text: "Kinetic Grid draws on a transparent canvas, with lines in the current text colour and the hover glow in a new accentColor prop (var(--primary) by default). It follows dark mode and theme changes as they happen.",
        components: ["kinetic-grid"],
      },
      {
        kind: "fixed",
        text: "Kinetic Grid fills its box and tracks the pointer correctly inside a CSS-scaled parent, such as a thumbnail.",
        components: ["kinetic-grid"],
      },
    ],
  },
  {
    date: "2026-11-05",
    slug: "production-grade",
    title: "Production-grade components",
    summary:
      "Every component now takes the props you would expect from a library, respects reduced motion, and is covered by accessibility tests that run on every push.",
    changes: [
      {
        kind: "removed",
        text: "Security Card. It was a one-off illustration rather than a reusable component, so it is no longer in the registry. Copies you already installed keep working.",
      },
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
