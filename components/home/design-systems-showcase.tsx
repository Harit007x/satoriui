import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DESIGN_SYSTEMS } from "@/design-systems";
import { DESIGN_SYSTEM_HERO } from "@/design-systems/demos";
import { CopyButton } from "@/components/docs/copy-button";
import { cn } from "@/lib/utils";
import { ScaledPreview } from "./scaled-preview";

export function DesignSystemsShowcase() {
  return (
    <div className="grid grid-cols-1 border-t border-dashed border-foreground/12 lg:grid-cols-2">
      {DESIGN_SYSTEMS.map((ds, i) => {
        const hero = DESIGN_SYSTEM_HERO[ds.slug];
        const command = `npx shadcn@latest add @satoriui/${ds.slug}`;
        return (
          <article
            key={ds.slug}
            className={cn(
              "group flex flex-col border-dashed border-foreground/12",
              i > 0 && "border-t lg:border-l lg:border-t-0",
            )}
          >
            {/* The dashboard has links of its own, so the card link overlays
                the preview instead of wrapping it. */}
            <div className="hatch-fill relative p-4 sm:p-7">
              <div className="overflow-hidden rounded-xl border bg-card shadow-sm transition-transform duration-500 ease-out group-hover:-translate-y-1 motion-reduce:transform-none">
                {hero && (
                  <ScaledPreview width={1180} scopeClass={ds.scopeClass} className="aspect-[16/10]">
                    <div className="bg-background p-6 text-foreground">{hero.element}</div>
                  </ScaledPreview>
                )}
              </div>
              <Link
                href={`/design-systems/${ds.slug}`}
                tabIndex={-1}
                aria-label={`${ds.title} design system`}
                className="absolute inset-0"
              />
            </div>

            <div className="flex flex-1 flex-col gap-4 border-t border-dashed border-foreground/12 px-5 py-6 sm:px-8">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <h3 className="text-xl font-semibold tracking-tight text-foreground">
                    <Link href={`/design-systems/${ds.slug}`} className="hover:underline hover:underline-offset-4">
                      {ds.title}
                    </Link>
                  </h3>
                  <p className="text-[14px] text-muted-foreground">{ds.tagline}</p>
                </div>
                <div className="flex shrink-0 gap-1.5 pt-1">
                  {ds.palettes.map((p) => (
                    <span
                      key={p.id}
                      title={p.label}
                      className="flex overflow-hidden rounded-md border border-foreground/15"
                    >
                      <span className="block size-4" style={{ backgroundColor: p.accent }} />
                      <span className="block size-4" style={{ backgroundColor: p.brand }} />
                    </span>
                  ))}
                </div>
              </div>
              <p className="line-clamp-3 text-[13.5px] leading-relaxed text-muted-foreground">{ds.description}</p>
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-1">
                <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border bg-code py-1 pl-3 pr-1">
                  <code className="thin-scrollbar flex-1 overflow-x-auto whitespace-nowrap font-mono text-[12px] text-foreground">
                    {command}
                  </code>
                  <CopyButton value={command} />
                </div>
                <Link
                  href={`/design-systems/${ds.slug}`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-foreground"
                >
                  Explore
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
