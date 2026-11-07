import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Layers, LayoutTemplate, Paintbrush, PlusSquare, Wand2 } from "lucide-react";
import { DESIGN_SYSTEMS } from "@/design-systems";
import { pageMetadata } from "@/lib/seo";
import { DocsPage, DocsRail } from "@/components/docs/docs-page";
import { McpCard } from "@/components/docs/mcp-card";

export const metadata: Metadata = pageMetadata({
  title: "Design systems for shadcn/ui",
  description:
    "Complete design systems for shadcn/ui: re-skin every component with one scoped stylesheet, plus the few components each system adds. Free, open source, one command to install.",
  path: "/design-systems",
  og: "design-systems",
});

const LAYERS = [
  {
    icon: Layers,
    title: "Foundation",
    body: "Plain shadcn/ui primitives, untouched. Button, Card, Input, Table, Dialog and the rest, installed through the shadcn CLI like any other project.",
  },
  {
    icon: Paintbrush,
    title: "Skin",
    body: "One stylesheet per system. It defines the system's tokens, bridges them onto the shadcn variables, and restyles details tokens cannot express by data-slot.",
  },
  {
    icon: PlusSquare,
    title: "Extras",
    body: "The few components a system adds on top of shadcn/ui, such as a KPI tile or a segmented control. They use the same tokens, so they match.",
  },
];

export default function DesignSystemsHome() {
  return (
    <DocsPage
      as="div"
      rail={
        <DocsRail footer={<McpCard />} />
      }
    >
      <header className="mb-12 space-y-5">
        <p className="eyebrow">Design systems</p>
        <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
          A whole look,
          <br />
          <span className="text-muted-foreground">not just a component.</span>
        </h1>
        <p className="max-w-xl text-[15px] leading-relaxed text-muted-foreground">
          Every new product needs a design system, and a generic one is the fastest way to look like
          everyone else. These are complete systems: the shadcn/ui components you already use,
          re-skinned by a single stylesheet, plus the few pieces each system adds. Install one and
          the whole app changes.
        </p>
      </header>

      {/* How it is layered */}
      <section className="mb-14">
        <div className="mb-5 flex items-baseline gap-3">
          <span className="font-mono text-[11px] text-muted-foreground/60">00</span>
          <h2 className="text-xl font-semibold leading-none tracking-tight">Three layers</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {LAYERS.map(({ icon: Icon, title, body }, i) => (
            <div key={title} className="rounded-xl border bg-card p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="inline-flex size-8 items-center justify-center rounded-md border bg-background text-muted-foreground">
                  <Icon className="size-4" />
                </span>
                <span className="font-mono text-[11px] text-muted-foreground/60">0{i + 1}</span>
              </div>
              <h3 className="text-[15px] font-semibold tracking-tight">{title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">
          Because the foundation never changes, a second system is another stylesheet, not another
          component library. Two systems can even share a page: each one is scoped to its own class.
        </p>
      </section>

      {/* Systems */}
      <section>
        <div className="mb-5 flex items-baseline gap-3">
          <span className="font-mono text-[11px] text-muted-foreground/60">01</span>
          <h2 className="text-xl font-semibold leading-none tracking-tight">Systems</h2>
        </div>
        <div className="grid gap-4">
          {DESIGN_SYSTEMS.map((ds) => (
            <Link
              key={ds.slug}
              href={`/design-systems/${ds.slug}`}
              className="group grid gap-5 rounded-xl border bg-card p-5 transition-[translate,box-shadow,border-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-[0_14px_32px_-18px_rgb(0_0_0/0.3)] focus-visible:-translate-y-0.5 motion-reduce:hover:translate-y-0 sm:grid-cols-[1fr_auto] sm:items-center sm:p-6"
            >
              <div className="min-w-0 space-y-2">
                <div className="flex items-center gap-2.5">
                  <h3 className="text-xl font-semibold tracking-tight">{ds.title}</h3>
                  <span className="rounded-full border border-green/30 bg-green/10 px-2 py-px font-mono text-[10px] font-semibold uppercase tracking-wider text-green">
                    new
                  </span>
                </div>
                <p className="text-[14px] font-medium text-foreground/80">{ds.tagline}</p>
                <p className="max-w-xl text-[13px] leading-relaxed text-muted-foreground">
                  {ds.description}
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 font-mono text-[11px] text-muted-foreground">
                  <span>{ds.foundation.length} primitives restyled</span>
                  <span>{ds.extras.length} extras</span>
                  {ds.palettes.length > 1 && <span>{ds.palettes.length} palettes</span>}
                </div>
              </div>
              <div className="flex items-center gap-4 sm:flex-col sm:items-end">
                <div className="flex gap-1.5">
                  {ds.palettes.map((p, pi) => (
                    <span
                      key={p.id}
                      aria-hidden
                      // The swatches hop up one after another on hover.
                      className="flex overflow-hidden rounded-md border border-foreground/15 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-y-0"
                      style={{ transitionDelay: `${pi * 40}ms` }}
                      title={p.label}
                    >
                      <span className="block size-5" style={{ backgroundColor: p.accent }} />
                      <span className="block size-5" style={{ backgroundColor: p.brand }} />
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
                  Explore
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Blocks and generator */}
      <section className="mt-14">
        <div className="mb-5 flex items-baseline gap-3">
          <span className="font-mono text-[11px] text-muted-foreground/60">02</span>
          <h2 className="text-xl font-semibold leading-none tracking-tight">Build with them</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            {
              href: "/design-systems/blocks",
              icon: LayoutTemplate,
              title: "Blocks",
              body: `Dashboards, tables, settings, sign-in, pricing and empty states. Each is written once and renders in ${DESIGN_SYSTEMS.map((d) => d.title).join(" or ")}: switch the system and the same screen changes.`,
            },
            {
              href: "/design-systems/generator",
              icon: Wand2,
              title: "Generator",
              body: "Pick a colour, corners, typefaces and density, and download a complete system of your own. Every block renders in it too.",
            },
          ].map(({ href, icon: Icon, title, body }) => (
            <Link
              key={href}
              href={href}
              className="group rounded-xl border bg-card p-5 transition-[translate,box-shadow,border-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-[0_14px_32px_-18px_rgb(0_0_0/0.3)] focus-visible:-translate-y-0.5 motion-reduce:hover:translate-y-0"
            >
              <span className="mb-3 inline-flex size-8 items-center justify-center rounded-md border bg-background text-muted-foreground">
                <Icon className="size-4" />
              </span>
              <h3 className="flex items-center gap-1.5 text-[15px] font-semibold tracking-tight">
                {title}
                <ArrowRight className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{body}</p>
            </Link>
          ))}
        </div>
      </section>
    </DocsPage>
  );
}
