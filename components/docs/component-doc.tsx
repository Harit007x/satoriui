import { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight, ExternalLink } from "lucide-react";
import { COMPONENT_DATES, formatDate } from "@/lib/component-dates";
import { componentJsonLd, jsonLd } from "@/lib/seo";
import { getComponentDocData } from "@/lib/registry";
import { GITHUB_URL } from "@/utils/constants";
import { Icons } from "@/components/icons";
import { PreviewFrame } from "./preview-frame";
import { InstallSection } from "./install-section";
import { CodeView } from "./code-view";
import { Toc } from "./toc";
import { McpCard } from "./mcp-card";
import { Pager } from "./pager";
import { CopyButton } from "./copy-button";

type ComponentDocProps = {
  /** Registry name, e.g. "pulse-button". */
  name: string;
  preview: ReactNode;
  /** Overrides the registry title. */
  title?: string;
  /** Overrides the registry description. */
  description?: string;
  scale?: number;
  innerStretch?: boolean;
  mobilePreviewImage?: string;
  previewClassName?: string;
  /** Extra content rendered between Usage and the pager. */
  children?: ReactNode;
};

const TOC = [
  { id: "preview", label: "Preview" },
  { id: "installation", label: "Installation" },
  { id: "usage", label: "Usage" },
];

/**
 * Server component. Resolves everything about a component from registry.json
 * and the package source, then lays out the full documentation page.
 */
export function ComponentDoc({
  name,
  preview,
  title,
  description,
  scale,
  innerStretch,
  mobilePreviewImage,
  previewClassName,
  children,
}: ComponentDocProps) {
  const data = getComponentDocData(name);
  const { item, nav, prev, next, source, target, usage, exportInfo } = data;
  // Components with the reducedMotion prop get the preview toggle and a section.
  const motionAware = /\breducedMotion\?:/.test(source);
  const toc = motionAware
    ? [...TOC, { id: "reduced-motion", label: "Reduced motion" }]
    : TOC;
  const heading = title ?? item.title;
  const blurb = description ?? item.description ?? "";
  const deps = [...(item.dependencies ?? []), ...(item.devDependencies ?? [])];
  const sourceUrl = `${GITHUB_URL}/blob/main/${item.files[0]?.path ?? ""}`;
  const dates = COMPONENT_DATES[name];

  return (
    <div className="flex gap-10 xl:gap-14">
      <article className="min-w-0 flex-1 py-8 lg:px-10 lg:py-10 xl:max-w-3xl 2xl:max-w-4xl">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(componentJsonLd(name)) }} />
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-[12.5px] text-muted-foreground">
          <Link href="/components" className="transition-colors hover:text-foreground">
            Components
          </Link>
          <ChevronRight className="size-3" />
          <Link
            href={`/components#${nav.groupSlug}`}
            className="transition-colors hover:text-foreground"
          >
            {nav.group}
          </Link>
          <ChevronRight className="size-3" />
          <span className="text-foreground">{heading}</span>
        </nav>

        {/* Title block */}
        <header className="mb-8 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
              {heading}
            </h1>
            {nav.badge && (
              <span className="mt-2 rounded-full border border-green/30 bg-green/10 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-green">
                {nav.badge}
              </span>
            )}
          </div>
          <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">{blurb}</p>
          {dates && (
            <p className="text-[12.5px] text-muted-foreground">
              Updated <time dateTime={dates.updated}>{formatDate(dates.updated)}</time>
              <span aria-hidden className="mx-2 text-muted-foreground/40">·</span>
              Added <time dateTime={dates.added}>{formatDate(dates.added)}</time>
              <span aria-hidden className="mx-2 text-muted-foreground/40">·</span>
              <Link href="/changelog" className="underline-offset-4 transition-colors hover:text-foreground hover:underline">
                Changelog
              </Link>
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {deps.map((dep) => (
              <span
                key={dep}
                className="inline-flex h-6 items-center rounded-md border bg-muted/50 px-2 font-mono text-[11px] text-muted-foreground"
              >
                {dep}
              </span>
            ))}
            <a
              href={sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-6 items-center gap-1.5 rounded-md border bg-background px-2 text-[11.5px] text-muted-foreground transition-colors hover:border-foreground/20 hover:text-foreground"
            >
              <Icons.github className="size-3" />
              Source
              <ExternalLink className="size-2.5" />
            </a>
            <CopyButton value={source} label="Copy source" className="h-6 border-border bg-background px-2 text-[11.5px]" />
          </div>
        </header>

        {/* Preview */}
        <section id="preview" className="scroll-mt-24">
          <PreviewFrame
            preview={preview}
            source={source}
            filename={target}
            scale={scale}
            innerStretch={innerStretch}
            mobilePreviewImage={mobilePreviewImage}
            previewClassName={previewClassName}
            motionToggle={motionAware}
          />
        </section>

        {/* Installation */}
        <section id="installation" className="mt-14 scroll-mt-24 space-y-5">
          <SectionHeading eyebrow="01" title="Installation" />
          <InstallSection
            name={name}
            target={target}
            source={source}
            dependencies={item.dependencies}
            devDependencies={item.devDependencies}
          />
        </section>

        {/* Usage */}
        <section id="usage" className="mt-14 scroll-mt-24 space-y-5">
          <SectionHeading eyebrow="02" title="Usage" />
          <CodeView code={usage} filename="app/page.tsx" showLineNumbers={false} />
          <p className="text-[13px] text-muted-foreground">
            Every prop is typed. Open the source to see the full props interface and defaults.
          </p>
        </section>

        {motionAware && (
          <section id="reduced-motion" className="mt-14 scroll-mt-24 space-y-5">
            <SectionHeading eyebrow="03" title="Reduced motion" />
            <p className="max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
              {heading} follows the visitor&apos;s &ldquo;reduce motion&rdquo; device setting on its
              own: movement, blur and looping effects stop, and fades stay. Use the{" "}
              <span className="font-medium text-foreground">Reduced motion</span> button on the
              preview to see that version. To decide yourself, set the{" "}
              <code className="rounded bg-muted px-1 py-0.5 font-mono text-[12.5px]">reducedMotion</code>{" "}
              prop on one instance, or wrap a whole section or app in Motion&apos;s{" "}
              <code className="rounded bg-muted px-1 py-0.5 font-mono text-[12.5px]">MotionConfig</code>.
            </p>
            <CodeView
              code={reducedMotionSnippet(exportInfo.identifier, exportInfo.acceptsChildren)}
              filename="app/page.tsx"
              showLineNumbers={false}
            />
          </section>
        )}

        {children}

        <div className="mt-16 border-t pt-8">
          <Pager prev={prev} next={next} />
        </div>
      </article>

      {/* Right rail */}
      <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-60 shrink-0 xl:block">
        <div className="thin-scrollbar flex h-full flex-col gap-8 overflow-y-auto py-10">
          <Toc items={toc} />
          <McpCard />
        </div>
      </aside>
    </div>
  );
}

function reducedMotionSnippet(name: string, acceptsChildren: boolean): string {
  const el = (prop: string) =>
    acceptsChildren ? `<${name}${prop}>…</${name}>` : `<${name}${prop} />`;
  return [
    `// Follows the visitor's device setting (the default, "user")`,
    el(""),
    "",
    "// Always the calm version, or always full motion",
    el(' reducedMotion="always"'),
    el(' reducedMotion="never"'),
    "",
    "// Or for everything inside, with Motion's MotionConfig",
    'import { MotionConfig } from "motion/react";',
    "",
    '<MotionConfig reducedMotion="always">',
    `  ${el("")}`,
    "</MotionConfig>",
  ].join("\n");
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="flex items-baseline gap-3">
      <span className="font-mono text-[11px] text-muted-foreground/60">{eyebrow}</span>
      <h2 className="text-xl font-semibold leading-none tracking-tight text-foreground">{title}</h2>
    </div>
  );
}
