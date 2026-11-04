import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getRegistryItem } from "@/lib/registry";
import { DESIGN_SYSTEMS } from "@/design-systems";
import { flattenComponentsNav } from "@/utils/constants";

/**
 * Share images (1200×630) for every page, rendered once at build time.
 * Keys: a component's registry name, "ds-<slug>" for a design system, or one
 * of the fixed pages below. Referenced through ogImage() in lib/seo.ts.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

const LOGO = `data:image/svg+xml;base64,${fs.readFileSync(path.join(process.cwd(), "app", "icon.svg")).toString("base64")}`;

type Card = { eyebrow: string; title: string; description: string };

const PAGES: Record<string, Card> = {
  home: {
    eyebrow: "Open source · shadcn/ui registry",
    title: "Animated React components and design systems",
    description: "Built with Tailwind CSS v4 and Motion. Installed with the shadcn CLI, so you own the code.",
  },
  components: {
    eyebrow: "Components",
    title: "Every Satori UI component",
    description: "Backgrounds, buttons, text animations and WebGL shaders for React and shadcn/ui.",
  },
  "design-systems": {
    eyebrow: "Design systems",
    title: "Re-skin shadcn/ui with one stylesheet",
    description: "Complete design systems: tokens, fonts and component styles, installed with one command.",
  },
  changelog: {
    eyebrow: "Changelog",
    title: "What's new in Satori UI",
    description: "New components, improvements and fixes, newest first.",
  },
  mcp: {
    eyebrow: "MCP server",
    title: "Satori UI for AI coding assistants",
    description: "Let Claude, Cursor or VS Code search and install components. No key, nothing to install.",
  },
};

function card(key: string): Card | null {
  if (PAGES[key]) return PAGES[key];
  if (key.startsWith("ds-")) {
    const ds = DESIGN_SYSTEMS.find((d) => d.slug === key.slice(3));
    return ds ? { eyebrow: "Design system", title: ds.title, description: ds.description } : null;
  }
  const nav = flattenComponentsNav().find((n) => n.name === key);
  const item = getRegistryItem(key);
  return nav && item ? { eyebrow: nav.group, title: nav.title, description: item.description ?? "" } : null;
}

export function generateStaticParams() {
  return [
    ...Object.keys(PAGES),
    ...DESIGN_SYSTEMS.map((d) => `ds-${d.slug}`),
    ...flattenComponentsNav().flatMap((n) => (n.name ? [n.name] : [])),
  ].map((key) => ({ key }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const c = card(key);
  if (!c) return new Response("Not found", { status: 404 });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(120% 120% at 100% 0%, #1d3a8a 0%, #0b1022 45%, #05060a 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- rendered to PNG, not a page */}
          <img src={LOGO} width={44} height={44} alt="" style={{ borderRadius: 10 }} />
          <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: -0.5 }}>Satori UI</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 24, color: "#93c5fd", textTransform: "uppercase", letterSpacing: 3 }}>
            {c.eyebrow}
          </div>
          <div style={{ fontSize: c.title.length > 32 ? 64 : 84, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
            {c.title}
          </div>
          <div style={{ fontSize: 30, lineHeight: 1.4, color: "rgba(255,255,255,0.72)", maxWidth: 980 }}>
            {c.description.length > 150 ? `${c.description.slice(0, 147)}…` : c.description}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 12 }}>
            {["React", "shadcn/ui", "Tailwind v4", "Motion", "MIT"].map((tag) => (
              <div
                key={tag}
                style={{
                  display: "flex",
                  padding: "8px 18px",
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.18)",
                  fontSize: 22,
                  color: "rgba(255,255,255,0.8)",
                }}
              >
                {tag}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 24, color: "rgba(255,255,255,0.6)" }}>satoriui.site</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
