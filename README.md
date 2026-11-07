# Satori UI

A collection of production-ready, interactive React components with physics-based motion, distributed as a [shadcn/ui](https://ui.shadcn.com) registry. Copy, paste, and ship.

Live site: [satoriui.site](https://satoriui.site)

## Using the components

Satori UI is not an npm library. Each component is installed as source into your project through the shadcn CLI, so you own the code. (A few early `@satoriui/*` 0.0.x uploads exist on npm; they are not maintained, so install through the CLI.)

Add the registry to your `components.json`:

```json
{
  "registries": {
    "@satoriui": "https://satoriui.site/r/{name}.json"
  }
}
```

Then install any component:

```bash
npx shadcn@latest add @satoriui/beacon-badge
# or by URL, without editing components.json
npx shadcn@latest add https://satoriui.site/r/beacon-badge.json
```

Files land in `components/satori-ui/`. Most components depend on [`motion`](https://motion.dev); the shader components also need `three`, `@react-three/fiber`, `@react-three/drei` and `three-stdlib`. The CLI installs those for you.

Every animated component honours `prefers-reduced-motion`: movement, blur and looping effects stop, and fades stay. Override it per instance with the `reducedMotion` prop (`"user"`, `"always"` or `"never"`).

What changed and when is on [satoriui.site/changelog](https://satoriui.site/changelog) ([RSS](https://satoriui.site/changelog/rss.xml)).

### MCP server

The site also serves a remote [MCP](https://modelcontextprotocol.io) server at `https://satoriui.site/mcp`, so AI coding assistants can search the registry, read component source and get install commands. Nothing to install:

```bash
claude mcp add --transport http satoriui https://satoriui.site/mcp
```

Setup for Claude Desktop, Cursor and VS Code is on [satoriui.site/components/mcp](https://satoriui.site/components/mcp). Agents without MCP can read [satoriui.site/llms.txt](https://satoriui.site/llms.txt), a plain-text index of every component and design system.

### Agent skill

For Claude Code, Cursor, Codex and other agents that support [skills](https://github.com/vercel-labs/skills), install the Satori UI skill. It teaches the agent which component fits a request, how to install it and the props that matter:

```bash
npx skills add Harit007x/satoriui --skill satoriui
```

The skill lives in [`skills/satoriui/SKILL.md`](skills/satoriui/SKILL.md) and works with or without the MCP server.

## Design systems

Beyond single components, Satori UI ships complete design systems: the shadcn/ui foundation re-skinned by one scoped stylesheet, plus the few components each system adds. There are two so far: **Cueit**, an Apple-inspired system for SaaS admin surfaces, and **Skita**, a dense, monospaced system for work tools, grey with a green accent.

```bash
npx shadcn@latest add @satoriui/cueit   # or @satoriui/skita
```

Then import `styles/<name>.css` from your globals and put `ds-<name>` on `<html>`. See [`design-systems/README.md`](design-systems/README.md) for how the layers fit together and how to add a system.

## Components

| Group           | Components                                                                              |
| --------------- | --------------------------------------------------------------------------------------- |
| Backgrounds     | `kinetic-grid`, `repelling-grid`                                                        |
| Showcases       | `keyboard`                                                                              |
| UI              | `scroll-tracker`, `flip-clock`, `pro-button`, `cyberpunk-button`, `beacon-badge`                 |
| Text animations | `typewriter-loop`, `encoded-reveal`, `slide-up-reveal`, `blur-reveal`, `shimmer-text`   |
| Shaders         | `fluid-shader`, `sphere-shader`                                                         |

## Repository layout

```
app/                 Next.js app router (landing page, docs, demo pages)
  components/        One demo page per component, grouped by category
  mcp/route.ts       Remote MCP endpoint (Streamable HTTP, stateless)
  llms.txt/route.ts  /llms.txt index for agents, built from registry.json
lib/mcp/             MCP tools, resources and prompts, read from registry.json
packages/<name>/     Component source: <name>.tsx plus a private package.json
design-systems/      Design systems: one scoped stylesheet + extras per system
components/ui/       shadcn/ui foundation the design systems restyle
components/          Site-only UI (sidebar, code block, showcase shell)
lib/component-source.ts  Reads packages/<name>/<name>.tsx so demo pages
                     show the real source instead of a copied string
registry.json        shadcn registry manifest (the list of installable items)
public/r/            Generated registry JSON, served at /r/<name>.json
utils/constants.ts   Sidebar navigation entries
```

## Development

```bash
pnpm install
pnpm dev                     # http://localhost:3000
pnpm check                   # typecheck + lint + registry check
pnpm test                    # accessibility tests (Vitest + jest-axe)
pnpm build
pnpm registry:install-test   # shadcn add every item into a fresh project, then typecheck
```

CI (`.github/workflows/ci.yml`) runs all of these on every push and pull request.

- `pnpm registry:check` (`scripts/check-registry.mjs`) checks that every item's files exist, that every package a file imports is in its `dependencies`, that `public/r/*.json` matches the source, and that every component has a docs page and a date.
- `pnpm registry:install-test` (`scripts/test-install.mjs`) serves `public/r` locally and installs every item with the real shadcn CLI, so it catches what a user's first install would hit. Pass names to test only some: `pnpm registry:install-test pro-button`.

### Adding a component

1. Create `packages/<name>/<name>.tsx` (and a `package.json` next to it, following the existing ones; keep `"private": true`). Gate movement behind `prefers-reduced-motion` like the existing components do.
2. Add an item to `registry.json` with its `dependencies`.
3. Add a demo page under `app/components/(<group>)/<name>/page.tsx`. Use `getComponentSource("<name>")` for the code block; do not paste the source into the page.
4. Add a sidebar entry in `utils/constants.ts`.
5. Add the component to `lib/component-dates.ts` and a line to `lib/changelog.ts`.
6. Add it to `tests/components.a11y.test.tsx`.
7. Run `pnpm registry:build` to regenerate `public/r/`, then `pnpm check`, `pnpm test` and `pnpm registry:install-test <name>`.

When you change an existing component, bump its `updated` date in `lib/component-dates.ts` and add a changelog line.

## Stack

Next.js 16, React 19, Tailwind CSS v4, Motion, Three.js via react-three-fiber, Zustand, shadcn CLI.

## License

[MIT](LICENSE)
