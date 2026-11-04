# Satori UI

A collection of production-ready, interactive React components with physics-based motion, distributed as a [shadcn/ui](https://ui.shadcn.com) registry. Copy, paste, and ship.

Live site: [satoriui.site](https://satoriui.site)

## Using the components

Satori UI is not an npm library. Each component is installed as source into your project through the shadcn CLI, so you own the code.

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

### MCP server

The site also serves a remote [MCP](https://modelcontextprotocol.io) server at `https://satoriui.site/mcp`, so AI coding assistants can search the registry, read component source and get install commands. Nothing to install:

```bash
claude mcp add --transport http satoriui https://satoriui.site/mcp
```

Setup for Claude Desktop, Cursor and VS Code is on [satoriui.site/components/mcp](https://satoriui.site/components/mcp).

## Design systems

Beyond single components, Satori UI ships complete design systems: the shadcn/ui foundation re-skinned by one scoped stylesheet, plus the few components each system adds. There are three so far: **Cueit**, an Apple-inspired system for SaaS admin surfaces; **Skita**, a dense, monospaced workspace system in zinc and one green; and **Shunry**, Cueit's Apple grammar on warm, opaque greige grounds.

```bash
npx shadcn@latest add @satoriui/cueit   # or @satoriui/skita, @satoriui/shunry
```

Then import `styles/<name>.css` from your globals and put `ds-<name>` on `<html>`. See [`design-systems/README.md`](design-systems/README.md) for how the layers fit together and how to add a system.

## Components

| Group           | Components                                                                              |
| --------------- | --------------------------------------------------------------------------------------- |
| Backgrounds     | `kinetic-grid`, `repelling-grid`                                                        |
| Showcases       | `keyboard`, `security-card`                                                             |
| UI              | `scroll-tracker`, `flip-clock`, `pro-button`, `cyberpunk-button`, `beacon-badge`                 |
| Text animations | `typewriter-loop`, `encoded-reveal`, `slide-up-reveal`, `blur-reveal`, `shimmer-text`   |
| Shaders         | `fluid-shader`, `sphere-shader`                                                         |

## Repository layout

```
app/                 Next.js app router (landing page, docs, demo pages)
  components/        One demo page per component, grouped by category
  mcp/route.ts       Remote MCP endpoint (Streamable HTTP, stateless)
lib/mcp/             MCP tools, resources and prompts, read from registry.json
packages/<name>/     Component source: <name>.tsx plus a small package.json
design-systems/      Design systems: one scoped stylesheet + extras per system
components/ui/       shadcn/ui foundation the design systems restyle
components/          Site-only UI (sidebar, code block, showcase shell)
lib/component-source.ts  Reads packages/<name>/<name>.tsx so demo pages
                     show the real source instead of a copied string
registry.json        shadcn registry manifest (the list of installable items)
public/r/            Generated registry JSON, served at /r/<name>.json
utils/constants.tsx  Sidebar navigation entries
```

## Development

```bash
pnpm install
pnpm dev            # http://localhost:3000
pnpm lint
pnpm build
```

### Adding a component

1. Create `packages/<name>/<name>.tsx` (and a `package.json` next to it, following the existing ones).
2. Add an item to `registry.json` with its `dependencies`.
3. Add a demo page under `app/components/(<group>)/<name>/page.tsx`. Use `getComponentSource("<name>")` for the code block; do not paste the source into the page.
4. Add a sidebar entry in `utils/constants.tsx`.
5. Run `pnpm registry:build` to regenerate `public/r/`.
6. Test locally with `npx shadcn@latest add http://localhost:3000/r/<name>.json`, then deploy.

## Stack

Next.js 16, React 19, Tailwind CSS v4, Motion, Three.js via react-three-fiber, Zustand, shadcn CLI.

## License

MIT
