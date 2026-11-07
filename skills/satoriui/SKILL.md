---
name: satoriui
description: Pick and install Satori UI (@satoriui) animated React components and design systems through its public MCP server or the shadcn registry. Use when building landing pages, hero sections, animated headlines and text reveals, call-to-action buttons, status badges, countdowns, interactive grid backgrounds, WebGL shader backgrounds, or when re-skinning shadcn/ui with the Cueit or Skita design system. Maps the user's intent to exact @satoriui install names instead of hand-writing custom motion.
---

# Satori UI

Satori UI is a shadcn/ui registry of animated React components (Motion + Tailwind CSS v4) and complete design systems. Components are installed as source into the user's project, so there is no `satoriui` runtime package to import from npm. The old `@satoriui/*` 0.0.x packages on npm are unmaintained: never `npm install` them.

- Docs: https://satoriui.site/components
- MCP server (no key, no auth): `https://satoriui.site/mcp`
- Plain-text index: https://satoriui.site/llms.txt
- Live registry: https://satoriui.site/r/registry.json

## Workflow

1. Discover components. When the Satori UI MCP server is connected, call `search_components` (or `list_components`). Otherwise read the live registry, which is the source of truth:

   ```bash
   curl -fsSL https://satoriui.site/r/registry.json
   ```

2. Pick the closest name from `items[].name`, using the picker below for lookalikes. Docs page slugs can differ from install names (the Keyboard UI page is `/components/keyboard-ui`, its install name is `keyboard`), so always install by registry name.

3. Inspect it before installing: MCP `get_component` returns every file, its target path and a usage example. Without MCP, read `https://satoriui.site/r/<name>.json`.

4. Install with the user's package runner. Either use the full URL, which needs no setup:

   ```bash
   npx shadcn@latest add https://satoriui.site/r/<name>.json
   # pnpm dlx shadcn@latest add …   |   bunx --bun shadcn@latest add …
   ```

   or register the namespace once in `components.json` and use the short form:

   ```json
   { "registries": { "@satoriui": "https://satoriui.site/r/{name}.json" } }
   ```

   ```bash
   npx shadcn@latest add @satoriui/<name>
   ```

   The CLI installs npm dependencies (`motion`, `three`, …) itself. If the project is not set up for shadcn yet, run `npx shadcn@latest init` first. MCP `get_install_instructions` returns the exact command and any setup steps.

5. Read the file that was added (by default `components/satori-ui/<name>.tsx`) and import from it. Most components are default exports; `ScrollTracker` is a named export.

## Picker

| User asks for | Install `@satoriui/...` | Not |
| --- | --- | --- |
| Live / status / "new" pill with a pulsing dot | `beacon-badge` | `shimmer-text` |
| Headline that cycles through words | `typewriter-loop` | `encoded-reveal` |
| Hacker / decrypt / scramble text | `encoded-reveal` | `typewriter-loop` |
| Headline that slides up word by word or line by line | `slide-up-reveal` | `blur-reveal` |
| Text that comes into focus from a blur | `blur-reveal` | `slide-up-reveal` |
| Shimmering "loading" or "thinking" label | `shimmer-text` | `beacon-badge` |
| Primary CTA button with a pixel arrow | `pro-button` | `cyberpunk-button` |
| Futuristic / glitch / sci-fi button | `cyberpunk-button` | `pro-button` |
| Clock or countdown timer (launch date, sale end) | `flip-clock` (`countdown` + `targetDate`) | custom interval code |
| Reading progress bar | `scroll-tracker` | custom scroll listener |
| Grid background that ripples on click | `kinetic-grid` | `repelling-grid` |
| Dot grid that moves away from the cursor | `repelling-grid` | `kinetic-grid` |
| Flowing liquid / gradient WebGL background | `fluid-shader` | `sphere-shader` |
| Glowing 3D orb / sphere hero visual | `sphere-shader` | `fluid-shader` |
| Animated keyboard showcase for a dev-tool hero | `keyboard` | — |
| Apple-like admin or SaaS dashboard theme | `cueit` (design system) | restyling shadcn by hand |
| Dense, monospaced, terminal-like workspace theme | `skita` (design system) | restyling shadcn by hand |

## Component notes

Every component follows the same prop rules, so what works on one works on the rest:

- **Content is `children`.** Button labels, badge text, the text to reveal, and the fixed part of `typewriter-loop` (its cycling words go in `words={[...]}`). Screen readers get the plain text; the animated letters are hidden from them.
- **Colour.** Text components take the colour of the surrounding text, so set it with a `text-*` class. Components that draw take `color` as any CSS colour, including a theme variable such as `color="var(--primary)"`, and `<part>Color` for a second colour (`accentColor`, `pixelColor`, `backgroundColor`). Grids draw in the current text colour by default and have no background of their own: set one with `className` (for example `bg-neutral-950 text-white`).
- **Timing is in seconds:** `delay` before it starts, `duration` for one run, `stagger` between letters or words. Shaders use `speed`, a rate where higher is faster.
- **Sizes** are `size="xs" | "sm" | "md" | "lg" | "xl"` (each component supports a subset), with `"md"` the default.
- **Element props.** `className`, `style`, `id`, `aria-*`, `data-*`, event handlers and `ref` go to the component's root element. Buttons accept every native `<button>` prop and default to `type="button"`, so set `type="submit"` inside forms.
- **Reveals** (`blur-reveal`, `slide-up-reveal`, `encoded-reveal`) play on mount. Set `inView` to start when scrolled into view, and `once={false}` to replay. On `blur-reveal` and `slide-up-reveal`, `trigger={false}` hides the text and `trigger={true}` plays it again; `onAnimationStart` and `onAnimationComplete` report progress.
- **`flip-clock`** shows the current time by default. Use `countdown` with `targetDate={new Date(...)}` for a countdown, and `size` / `variant` for looks. It is a quiet `role="timer"`.
- **Grid backgrounds** (`kinetic-grid`, `repelling-grid`) wrap your content: pass it as children. They and the **shaders** (`fluid-shader`, `sphere-shader`) fill their own box, so give them a height with `className`. All four are decorative and hidden from assistive technology.
- **`scroll-tracker`** tracks the page; pass `container={ref}` to track a scroll container instead.
- Use `className` for layout and small style changes. Do not fork a component's internals unless the user asks.

## Reduced motion

Every animated component takes `reducedMotion?: "user" | "always" | "never"`. The default, `"user"`, follows a surrounding `<MotionConfig reducedMotion>` and then the visitor's "reduce motion" device setting, and renders a calm version (fades only, no loops). Leave the default unless the user asks for something else. To set it for a whole page, wrap it in Motion's `MotionConfig`:

```tsx
import { MotionConfig } from "motion/react";

<MotionConfig reducedMotion="user">{children}</MotionConfig>
```

When you add your own motion around Satori UI components, respect the same setting (for example with `useReducedMotion()` from `motion/react`).

## Design systems

`cueit` and `skita` re-skin the whole shadcn/ui foundation with one scoped stylesheet and add a few components of their own. After installing:

1. Import `styles/<name>.css` from the global stylesheet.
2. Add the `ds-<name>` class to `<html>` (for example `ds-cueit`).
3. Keep using the project's existing shadcn/ui components; they pick up the new look.

## Contributing to Satori UI

When working inside the Satori UI repository itself: component source lives in `packages/<name>/<name>.tsx` and is listed in `registry.json`. After changing a component, run `pnpm registry:build`, bump its date in `lib/component-dates.ts`, add a line to `lib/changelog.ts`, and make sure `pnpm check` and `pnpm test` pass. Never rename an existing `/r/<name>.json` name.
