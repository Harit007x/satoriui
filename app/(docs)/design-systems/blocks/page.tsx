import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { BLOCKS, type BlockCategory } from "@/design-systems/blocks/manifest";
import { renderBlock } from "@/design-systems/blocks/registry";
import { DESIGN_SYSTEMS } from "@/design-systems";
import { ScopedThumb } from "./_components/scoped";
import { SystemSwitcher } from "./_components/system-context";
import { DocsPage } from "@/components/docs/docs-page";

export const metadata: Metadata = {
  title: "Blocks",
  description:
    "Screens and page sections that render in every Satori UI design system. Install a block once and it takes the look of whichever system scopes it.",
};

const CATEGORIES: { id: BlockCategory; title: string; blurb: string }[] = [
  {
    id: "marketing",
    title: "Landing page",
    blurb: "The sections of a landing page, from hero to footer, with Satori UI motion drawn in the system's own colours.",
  },
  {
    id: "application",
    title: "Application",
    blurb: "Screens that live inside a product: dashboards, tables, settings, forms.",
  },
  {
    id: "page",
    title: "Pages",
    blurb: "The pages around a product: sign in, pricing, and what to show when there is nothing yet.",
  },
];

export default function BlocksIndex() {
  const names = DESIGN_SYSTEMS.map((ds) => ds.title);
  return (
    <DocsPage width="wide">
      <header className="mb-10 space-y-5">
        <p className="eyebrow">Blocks</p>
        <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
          One block,
          <br />
          <span className="text-muted-foreground">every system.</span>
        </h1>
        <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          Each block is written once, against a small contract every design system implements. Put it
          inside {names.join(" or ")} and it becomes a screen in that system, with nothing in the
          markup changed. Switch systems below and watch every block change.
        </p>
        <div className="sticky top-16 z-10 lg:top-4 flex w-fit items-center gap-3 rounded-xl border bg-background/85 p-1.5 pr-3 shadow-sm backdrop-blur">
          <SystemSwitcher />
          <span className="hidden text-xs text-muted-foreground sm:inline">Renders every block below</span>
        </div>
      </header>

      {CATEGORIES.map((cat, ci) => {
        const blocks = BLOCKS.filter((b) => b.category === cat.id);
        if (!blocks.length) return null;
        return (
          <section key={cat.id} className="mb-14">
            <div className="mb-2 flex items-baseline gap-3">
              <span className="font-mono text-[11px] text-muted-foreground/60">0{ci + 1}</span>
              <h2 className="text-xl font-semibold leading-none tracking-tight">{cat.title}</h2>
            </div>
            <p className="mb-5 text-[13.5px] text-muted-foreground">{cat.blurb}</p>
            <div className="grid gap-5 lg:grid-cols-2">
              {blocks.map((block) => {
                return (
                  <div
                    key={block.name}
                    className={
                      // Lifts on hover (and keyboard focus) while the thumbnail
                      // zooms in a touch inside its frame.
                      "group relative overflow-hidden rounded-xl border bg-card transition-[translate,box-shadow,border-color] duration-300 ease-out " +
                      "hover:-translate-y-1 hover:border-foreground/20 hover:shadow-[0_18px_40px_-20px_rgb(0_0_0/0.35)] " +
                      "has-focus-visible:-translate-y-1 has-focus-visible:ring-2 has-focus-visible:ring-ring " +
                      "motion-reduce:transition-colors motion-reduce:hover:translate-y-0 motion-reduce:has-focus-visible:translate-y-0"
                    }
                  >
                    <div className="relative h-72 overflow-hidden border-b">
                      <div className="h-full origin-top transition-transform duration-500 ease-out group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
                        <ScopedThumb>{renderBlock(block.name)}</ScopedThumb>
                      </div>
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-card to-transparent" />
                    </div>
                    <div className="flex items-start justify-between gap-4 p-4">
                      <div className="min-w-0 space-y-1">
                        <h3 className="text-[15px] font-semibold tracking-tight">
                          {/* A stretched link: the thumbnail holds links of its own, and
                              anchors cannot nest. */}
                          <Link
                            href={`/design-systems/blocks/${block.name}`}
                            className="after:absolute after:inset-0 focus-visible:outline-none"
                          >
                            {block.title}
                          </Link>
                        </h3>
                        <p className="text-[13px] leading-relaxed text-muted-foreground">{block.description}</p>
                      </div>
                      <ArrowRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </DocsPage>
  );
}
