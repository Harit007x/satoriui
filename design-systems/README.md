# Design systems

A design system in Satori UI is a complete look for an app, not a single component. Each one is built in three layers so that adding a second system never means forking a component library.

| Layer      | What it is                                                                 | Where                               |
| ---------- | -------------------------------------------------------------------------- | ----------------------------------- |
| Foundation | Plain shadcn/ui primitives, never edited                                   | `components/ui/`                    |
| Skin       | One stylesheet per system: tokens, a bridge onto shadcn's variables, and a cosmetic layer keyed by `data-slot` | `design-systems/<slug>/<slug>.css`  |
| Extras     | The few components a system adds on top                                    | `design-systems/<slug>/*.tsx`       |

## How a skin works

1. **Vocabulary.** The system's own tokens live as `--ds-*` custom properties under a scope class (`.ds-cueit`). Dark mode is `.ds-cueit:where(.dark, .dark *)`, so the host's theme toggle drives it.
2. **Bridge.** Inside the same scope, every shadcn variable (`--primary`, `--border`, `--radius` …) is pointed at a `--ds-*` token. That alone re-skins every primitive.
3. **Cosmetics.** Details tokens cannot express (squircle corners, press-to-shrink, the focus halo, switch proportions) are set per primitive with selectors like `[data-slot="button"]:where(.ds-cueit, .ds-cueit *)`. These rules are unlayered on purpose so they beat the utility classes the primitives carry. Because they also beat a `className` the consumer passes, they only set skin (colour, border, radius, shadow, type, motion) and never padding, gap or width.
4. **Tailwind.** The file also carries `@theme` blocks (type steps, semantic colour utilities, radii) and `@utility` helpers (`mono-label`, `squircle`, `tint-success` …). Every system's file is imported into one build here, so a name two systems both define must be defined *identically* and read only `--ds-*` variables; each system then sets its own values. The `tint-*` utilities work this way. A name only one system uses can hold literal values.

The systems so far:

| System | Look | Extras |
| ------ | ---- | ------ |
| Cueit  | Apple-inspired: SF Pro / Hanken Grotesk, purple action, orange brand, squircles, a ten-step type scale | StatTile, SegmentedControl, PageHeader |
| Skita  | Dense workspace: Geist Mono body, Instrument Sans titles, zinc with a green accent, rings instead of borders, drawn at 110% | StatTile, ListGroup, CascadeLoader, PageHeader |
| Folio  | Editorial: warm paper, ink-black text and buttons, a vermilion accent, Instrument Serif italic titles and figures, small-caps mono labels, hairline rules, nearly square | Masthead, Figure |

### Rules that bite

- **Specificity on `<html>`.** The skin is imported at the top of `globals.css`, so the project's own `:root` and `.dark` blocks come later and would win a tie. Every scope block is also written as `html.ds-<slug>` to break it.
- **Move with `translate`.** Tailwind v4 positions with the `translate` property. A skin rule that uses `transform: translateX()` adds to the primitive's own offset instead of replacing it (this is how a switch thumb ends up outside its track).
- **tailwind-merge.** Custom font-size steps such as `text-title1` look like colours to tailwind-merge, which drops them next to `text-foreground`. The site's `lib/utils.ts` extends it; extras avoid `cn()` for those elements so they work in projects that have not.
- **Scale with Tailwind's variables, not with overrides.** Utilities read `--spacing`, `--text-*` and `--radius`, so a skin can re-point them inside its scope (Skita sets `--spacing: 0.275rem` to draw at 110%). Classes still win because nothing is overridden. A fixed size the primitive sets with an arbitrary value (the switch) has to be set in the cosmetic layer instead.
- **Overlays outside a subtree scope.** The dialog overlay renders next to the content, not inside it, so it never sees a subtree scope class. Scrim styling only applies when the class is on `<html>`.
- **Container queries in demos.** Demos sit in a frame far narrower than the window, so they use `@container` breakpoints, never `sm:` / `xl:`.

Because everything is scoped, two systems can share a page: the docs render each one inside its own class. Overlays that portal to `<body>` need the scope class on their content element when the scope is a subtree; with the class on `<html>` they need nothing.

## The block contract

Blocks (`design-systems/blocks/`, installed to `components/satori-ui/blocks/`) are screens written once that render in every system. They may use only:

1. **shadcn/ui primitives**, which every skin re-skins;
2. **shadcn's semantic utilities** (`bg-card`, `text-muted-foreground`, `border` …), which every bridge points at its own tokens;
3. **`tint-*`** for status;
4. **the `ds-*` contract utilities**, for the few things shadcn has no name for:

| Utility | What it is |
| ------- | ---------- |
| `ds-shell`, `ds-shell-sidebar`, `ds-shell-panel`, `ds-shell-topbar` | The app frame. Whether the panel is flat on the canvas (Cueit) or an inset, ringed sheet (Skita) is a system's call. |
| `ds-nav-item` | A navigation row; the current page carries `aria-current="page"`. |
| `ds-mark` | The product's logo square. |
| `ds-title`, `ds-subtitle`, `ds-stat`, `ds-label`, `ds-meta` | Page title, its subtitle, a KPI number, data about the content, a small value. |
| `ds-text`, `ds-small` | Body and secondary copy. Blocks use these instead of `text-sm` / `text-xs`, because a system may re-point Tailwind's steps. |
| `ds-tile`, `ds-tile-emphasis` | A surface the block draws itself, and the one emphasised surface per view. |
| `ds-well`, `ds-link`, `ds-ink`, `ds-hover` | An icon in an action wash, a link, action-coloured text, a quiet hover fill. |

The utilities live in **section 09** of each system's stylesheet, between `<block-contract>` markers, and must be byte for byte the same everywhere (the site compiles every system into one build). Each one reads only `--ds-*` variables, with a shadcn fallback; each system sets those variables in its **section 08**. Utilities set skin only; layout stays in the block's markup.

```
node design-systems/check-contract.mjs              # every copy identical, every variable set
node design-systems/check-contract.mjs --sync cueit # edit the contract in one file, copy it to the rest
```

Blocks avoid portalled overlays (Select, Dialog, DropdownMenu): a portal escapes a subtree scope, and a block cannot know which scope it is in. Add new blocks to `blocks/manifest.ts` and `blocks/registry.tsx`.

## The generator

`design-systems/generator/` turns a handful of choices (an action and an emphasis colour, neutrals, radius, typefaces, label style, size, density, elevation, press) into a complete stylesheet with the same sections as a hand-made system, the contract included. Colour work happens in OKLCH: text colours are stepped until they pass AA on their ground, labels on a fill pick white or ink by contrast, and a fill too close to its ground is moved away from it. It is pure TypeScript; `/design-systems/generator` renders the live preview by injecting the runtime part of the output into a scope, since the site's build already holds the identical `ds-*` and `tint-*` utilities.

## Files per system

```
design-systems/<slug>/
  <slug>.css        the skin (shipped to consumers as styles/<slug>.css)
  manifest.ts       pitch, principles, swatches and scale for the docs
  *.tsx             extras (shipped to components/satori-ui/<slug>/)
  demos/*.tsx       docs demos; their source is the Code tab
```

The manifest also drives the shared docs: `foundationNotes` (the line under each Foundations heading), `fontSetup` (install step 4), `textSizes` (the custom `text-*` steps for install step 5 and the site's `lib/utils.ts`). The docs chrome never uses a system's own utilities, so a new system needs no docs changes beyond its manifest and demos.

Give the stylesheet a section 08 with the block contract values and a copy of section 09 (`--sync` writes it), and run the checker. Register the system in `design-systems/index.ts`, its demos in `design-systems/demos.tsx`, its nav entry in `utils/constants.ts`, and its registry item in `registry.json`. The site imports each skin from `app/globals.css` and loads each system's fonts in `app/layout.tsx`.

Demos import extras from `@/components/satori-ui/<slug>/…`, which `tsconfig.json` aliases to `design-systems/<slug>/…`, so the code a reader sees is the code they would write after installing.
