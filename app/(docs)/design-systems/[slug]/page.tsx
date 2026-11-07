import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { DESIGN_SYSTEMS, getDesignSystem } from "@/design-systems";
import { DESIGN_SYSTEM_DEMOS, DESIGN_SYSTEM_HERO } from "@/design-systems/demos";
import { readDesignSystemFile } from "@/lib/design-systems";
import { pageMetadata } from "@/lib/seo";
import { DocsPage, DocsRail } from "@/components/docs/docs-page";
import { CodeView } from "@/components/docs/code-view";
import { CopyButton } from "@/components/docs/copy-button";
import { DsDemo } from "@/components/docs/ds-demo";
import { DsFoundations } from "@/components/docs/ds-foundations";
import { DsInstall } from "@/components/docs/ds-install";
import { McpCard } from "@/components/docs/mcp-card";
import { Toc } from "@/components/docs/toc";
import { cn } from "@/lib/utils";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return DESIGN_SYSTEMS.map((ds) => ({ slug: ds.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const ds = getDesignSystem(slug);
  if (!ds) return {};
  return pageMetadata({
    title: `${ds.title}: a design system for shadcn/ui`,
    description: ds.description,
    path: `/design-systems/${ds.slug}`,
    og: `ds-${ds.slug}`,
  });
}

export default async function DesignSystemPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const ds = getDesignSystem(slug);
  if (!ds) notFound();

  const hero = DESIGN_SYSTEM_HERO[ds.slug];
  const demos = DESIGN_SYSTEM_DEMOS[ds.slug] ?? [];
  const stylesheet = readDesignSystemFile(ds.slug, `${ds.slug}.css`);

  const toc = [
    { id: "overview", label: "Overview" },
    { id: "principles", label: "Principles" },
    { id: "installation", label: "Installation" },
    { id: "foundations", label: "Foundations" },
    { id: "components", label: "Components" },
    ...demos.map((d) => ({ id: d.id, label: d.title })),
    { id: "extras", label: "Extras" },
    { id: "stylesheet", label: "Stylesheet" },
  ];

  return (
    <DocsPage
      as="article"
      rail={
        <DocsRail footer={<McpCard />}>
          <Toc items={toc} />
        </DocsRail>
      }
    >
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-[12.5px] text-muted-foreground">
        <Link href="/design-systems" className="transition-colors hover:text-foreground">
          Design systems
        </Link>
        <ChevronRight className="size-3" />
        <span className="text-foreground">{ds.title}</span>
      </nav>

      {/* Title block */}
      <header className="mb-8 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <h1 className="text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
            {ds.title}
          </h1>
          <span className="mt-2 rounded-full border border-green/30 bg-green/10 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-green">
            new
          </span>
        </div>
        <p className="text-[17px] font-medium tracking-tight text-foreground/85">{ds.tagline}</p>
        <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">{ds.description}</p>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="inline-flex h-6 items-center rounded-md border bg-muted/50 px-2 font-mono text-[11px] text-muted-foreground">
            {ds.foundation.length} primitives
          </span>
          <span className="inline-flex h-6 items-center rounded-md border bg-muted/50 px-2 font-mono text-[11px] text-muted-foreground">
            {ds.extras.length} extras
          </span>
          <span className="inline-flex h-6 items-center rounded-md border bg-muted/50 px-2 font-mono text-[11px] text-muted-foreground">
            .{ds.scopeClass}
          </span>
          <CopyButton
            value={stylesheet}
            label="Copy stylesheet"
            className="h-6 border-border bg-background px-2 text-[11.5px]"
          />
        </div>
      </header>

      {/* Hero composition */}
      {hero && <DsDemo ds={ds} demo={hero} headingLevel="h2" />}

      {/* Principles */}
      <section id="principles" className="mt-14 scroll-mt-24 lg:scroll-mt-10 space-y-5">
        <SectionHeading eyebrow="01" title="Principles" />
        <div className="grid gap-3 sm:grid-cols-2">
          {ds.principles.map((p, i) => (
            <div key={p.title} className="rounded-xl border bg-card p-5">
              <div className="mb-2 flex items-baseline gap-2.5">
                <span className="font-mono text-[11px] text-muted-foreground/60">0{i + 1}</span>
                <h3 className="text-[15px] font-semibold tracking-tight">{p.title}</h3>
              </div>
              <p className="text-[13px] leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Installation */}
      <section id="installation" className="mt-14 scroll-mt-24 lg:scroll-mt-10 space-y-5">
        <SectionHeading eyebrow="02" title="Installation" />
        <DsInstall ds={ds} />
      </section>

      {/* Foundations */}
      <section id="foundations" className="mt-14 scroll-mt-24 lg:scroll-mt-10 space-y-6">
        <SectionHeading eyebrow="03" title="Foundations" />
        <DsFoundations ds={ds} />
      </section>

      {/* Components */}
      <section id="components" className="mt-14 scroll-mt-24 lg:scroll-mt-10 space-y-6">
        <SectionHeading eyebrow="04" title="Components" />
        <p className="max-w-2xl text-[13.5px] leading-relaxed text-muted-foreground">
          Every demo below is the stock shadcn/ui component. Nothing in{" "}
          <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">components/ui</code> was
          edited: the stylesheet does all of it. The Code tab shows exactly what you would write.
        </p>
        <div className="space-y-12">
          {demos.map((demo) => (
            <DsDemo key={demo.id} ds={ds} demo={demo} />
          ))}
        </div>
      </section>

      {/* Extras */}
      <section id="extras" className="mt-14 scroll-mt-24 lg:scroll-mt-10 space-y-5">
        <SectionHeading eyebrow="05" title="Extras" />
        <p className="max-w-2xl text-[13.5px] leading-relaxed text-muted-foreground">
          The components this system adds on top of the foundation. They install to{" "}
          <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
            components/satori-ui/{ds.slug}/
          </code>{" "}
          and read the same tokens as everything else.
        </p>
        <div className="space-y-6">
          {ds.extras.map((extra) => (
            <div key={extra.file} className="space-y-3">
              <div className="space-y-1">
                <h3 className="text-[15px] font-semibold tracking-tight">{extra.name}</h3>
                <p className="text-[13px] leading-relaxed text-muted-foreground">{extra.description}</p>
              </div>
              <CodeView
                code={readDesignSystemFile(ds.slug, extra.file)}
                filename={`components/satori-ui/${ds.slug}/${extra.file}`}
                collapsedHeight={280}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Stylesheet */}
      <section id="stylesheet" className="mt-14 scroll-mt-24 lg:scroll-mt-10 space-y-5">
        <SectionHeading eyebrow="06" title="Stylesheet" />
        <p className="max-w-2xl text-[13.5px] leading-relaxed text-muted-foreground">
          The whole system is this one file. Read it top to bottom: the vocabulary, the dark theme,
          the palettes, the Tailwind theme, the utilities, and then the cosmetic layer over each
          primitive.
        </p>
        <CodeView code={stylesheet} filename={`styles/${ds.slug}.css`} collapsedHeight={420} />
      </section>

      <div className="mt-16 border-t pt-8">
        <Link
          href="/design-systems"
          className={cn(
            "group flex items-center gap-3 rounded-xl border bg-card p-4 transition-colors hover:border-foreground/20 hover:bg-accent/40",
          )}
        >
          <span className="min-w-0">
            <span className="eyebrow block">Back to</span>
            <span className="block text-sm font-medium text-foreground">All design systems</span>
          </span>
        </Link>
      </div>
    </DocsPage>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="flex items-baseline gap-3">
      <span className="font-mono text-[11px] text-muted-foreground/60">{eyebrow}</span>
      <h2 className="text-xl font-semibold leading-none tracking-tight text-foreground">{title}</h2>
    </div>
  );
}
