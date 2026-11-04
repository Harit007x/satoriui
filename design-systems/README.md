# Design systems

A design system in Satori UI is a complete look for an app, not a single component. Each one is built in three layers so that adding a second system never means forking a component library.

| Layer      | What it is                                                                 | Where                               |
| ---------- | -------------------------------------------------------------------------- | ----------------------------------- |
| Foundation | Plain shadcn/ui primitives, never edited                                   | `components/ui/`                    |
| Skin       | One stylesheet per system: tokens, a bridge onto shadcn's variables, and a cosmetic layer keyed by `data-slot` | `design-systems/<slug>/<slug>.css`  |
| Extras     | The few components a system genuinely adds                                 | `design-systems/<slug>/*.tsx`       |

## How a skin works

1. **Vocabulary.** The system's own tokens live as `--ds-*` custom properties under a scope class (`.ds-cueit`). Dark mode is `.ds-cueit:where(.dark, .dark *)`, so the host's theme toggle drives it.
2. **Bridge.** Inside the same scope, every shadcn variable (`--primary`, `--border`, `--radius` …) is pointed at a `--ds-*` token. That alone re-skins every primitive.
3. **Cosmetics.** Details tokens cannot express (squircle corners, press-to-shrink, the focus halo, switch proportions) are set per primitive with selectors like `[data-slot="button"]:where(.ds-cueit, .ds-cueit *)`. These rules are unlayered on purpose so they beat the utility classes the primitives carry. Because they also beat a `className` the consumer passes, they only set skin (colour, border, radius, shadow, type, motion) and never padding, gap or width.
4. **Tailwind.** The file also carries `@theme` blocks (type steps, semantic colour utilities, radii) and `@utility` helpers (`mono-label`, `squircle`, `tint-success` …). Every system's file is imported into one build here, so a name two systems both define must be defined *identically* and read only `--ds-*` variables; each system then sets its own values. The `tint-*` utilities work this way. A name only one system uses can hold literal values.

The systems so far:

| System | Look | Extras |
| ------ | ---- | ------ |
| Cueit  | Apple-inspired: SF Pro / Hanken Grotesk, purple action, orange brand, squircles, a ten-step type scale | StatTile, SegmentedControl, PageHeader |
| Skita  | Dense workspace: Geist Mono body, Instrument Sans titles, zinc and one green, rings instead of borders, drawn at 110% | StatTile, ListGroup, CascadeLoader, PageHeader |
| Shunry | Cueit's Apple grammar on warm, opaque grounds: greige sidebar and canvas under white cards, opaque chrome, a neutral nav scrim, a sunken table head, an opt-in colour swap | StatTile, SegmentedControl, ListGroup, CascadeLoader, PageHeader |

### Rules that bite

- **Specificity on `<html>`.** The skin is imported at the top of `globals.css`, so the project's own `:root` and `.dark` blocks come later and would win a tie. Every scope block is also written as `html.ds-<slug>` to break it.
- **Move with `translate`.** Tailwind v4 positions with the `translate` property. A skin rule that uses `transform: translateX()` adds to the primitive's own offset instead of replacing it (this is how a switch thumb ends up outside its track).
- **tailwind-merge.** Custom font-size steps such as `text-title1` look like colours to tailwind-merge, which drops them next to `text-foreground`. The site's `lib/utils.ts` extends it; extras avoid `cn()` for those elements so they work in projects that have not.
- **Scale with Tailwind's variables, not with overrides.** Utilities read `--spacing`, `--text-*` and `--radius`, so a skin can re-point them inside its scope (Skita sets `--spacing: 0.275rem` to draw at 110%). Classes still win because nothing is overridden. A fixed size the primitive sets with an arbitrary value (the switch) has to be set in the cosmetic layer instead.
- **Overlays outside a subtree scope.** The dialog overlay renders next to the content, not inside it, so it never sees a subtree scope class. Scrim styling only applies when the class is on `<html>`.
- **Container queries in demos.** Demos sit in a frame far narrower than the window, so they use `@container` breakpoints, never `sm:` / `xl:`.

Because everything is scoped, two systems can share a page: the docs render each one inside its own class. Overlays that portal to `<body>` need the scope class on their content element when the scope is a subtree; with the class on `<html>` they need nothing.

## Files per system

```
design-systems/<slug>/
  <slug>.css        the skin (shipped to consumers as styles/<slug>.css)
  manifest.ts       pitch, principles, swatches and scale for the docs
  *.tsx             extras (shipped to components/satori-ui/<slug>/)
  demos/*.tsx       docs demos; their source is the Code tab
```

The manifest also drives the shared docs: `foundationNotes` (the line under each Foundations heading), `fontSetup` (install step 4), `textSizes` (the custom `text-*` steps for install step 5 and the site's `lib/utils.ts`). The docs chrome never uses a system's own utilities, so a new system needs no docs changes beyond its manifest and demos.

Register the system in `design-systems/index.ts`, its demos in `design-systems/demos.tsx`, its nav entry in `utils/constants.ts`, and its registry item in `registry.json`. The site imports each skin from `app/globals.css` and loads each system's fonts in `app/layout.tsx`.

Demos import extras from `@/components/satori-ui/<slug>/…`, which `tsconfig.json` aliases to `design-systems/<slug>/…`, so the code a reader sees is the code they would write after installing.
