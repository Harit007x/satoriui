import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Layers, Paintbrush, PlusSquare } from "lucide-react";
import { DESIGN_SYSTEMS } from "@/design-systems";
import { McpCard } from "@/components/docs/mcp-card";

export const metadata: Metadata = {
  title: "Design systems",
  description:
    "Complete design systems for Satori UI: a shadcn/ui foundation re-skinned by a single scoped stylesheet, plus the few components each system adds.",
};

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
    body: "The handful of components a system genuinely adds, such as a KPI tile or a segmented control, built on the same tokens so they belong.",
  },
];

export default function DesignSystemsHome() {
  return (
    <div className="flex gap-10 xl:gap-14">
      <div className="min-w-0 flex-1 py-8 lg:px-10 lg:py-10 xl:max-w-3xl 2xl:max-w-4xl">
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
                className="group grid gap-5 rounded-xl border bg-card p-5 transition-colors hover:border-foreground/20 sm:grid-cols-[1fr_auto] sm:items-center sm:p-6"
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
                    {ds.palettes.map((p) => (
                      <span
                        key={p.id}
                        aria-hidden
                        className="flex overflow-hidden rounded-md border border-foreground/15"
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
      </div>

      <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-60 shrink-0 xl:block">
        <div className="thin-scrollbar flex h-full flex-col gap-8 overflow-y-auto py-10">
          <McpCard />
        </div>
      </aside>
    </div>
  );
}
