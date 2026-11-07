import { ReactNode } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { COMPONENT_DATES, formatDate } from "@/lib/component-dates";
import { componentJsonLd, jsonLd } from "@/lib/seo";
import { getComponentDocData, getRegistryItem } from "@/lib/registry";
import { getExampleSource } from "@/lib/component-source";
import { getPropsDoc } from "@/lib/component-props";
import { PreviewFrame } from "./preview-frame";
import { InstallSection } from "./install-section";
import { CodeView } from "./code-view";
import { Toc, type TocItem } from "./toc";
import { DocsPage, DocsRail } from "./docs-page";
import { McpCard } from "./mcp-card";
import { Pager } from "./pager";
import { CopyButton } from "./copy-button";
import { PropsTable } from "./props-table";

export type DocExample = {
  /** The example's file in examples/<name>/, without ".tsx". Its source is the Code tab. */
  file: string;
  title: string;
  description?: string;
  preview: ReactNode;
  scale?: number;
  innerStretch?: boolean;
  previewClassName?: string;
};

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
  /** Worked examples, shown after Usage. */
  examples?: DocExample[];
  /** Extra content rendered between Usage and the pager. */
  children?: ReactNode;
};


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
  examples = [],
  children,
}: ComponentDocProps) {
  const data = getComponentDocData(name);
  const { item, nav, prev, next, source, target, usage, exportInfo } = data;
  // Components with the reducedMotion prop get the preview toggle and a section.
  const motionAware = /\breducedMotion\?:/.test(source);
  const propsDoc = getPropsDoc(source, exportInfo.identifier);
  const targetOf = (pkg: string) =>
    getRegistryItem(pkg)?.files[0]?.target ?? `components/satori-ui/${pkg}.tsx`;
  const exampleSources = examples.map((ex) => getExampleSource(name, ex.file, targetOf));
  const toc: TocItem[] = [
    { id: "preview", label: "Preview", description: "Live component demo" },
    {
      id: "installation",
      label: "Installation",
      description: "CLI command or the source",
      children: [{ label: target }],
    },
    { id: "usage", label: "Usage", description: "Import it and render it" },
    ...(examples.length
      ? [
          {
            id: "examples",
            label: "Examples",
            description: "In real layouts",
            children: examples.map((ex) => ({ id: `example-${ex.file}`, label: ex.title })),
          },
        ]
      : []),
    ...(propsDoc?.props.length
      ? [{ id: "props", label: "Props", description: "Every prop and its default" }]
      : []),
    ...(motionAware
      ? [{ id: "reduced-motion", label: "Reduced motion", description: "The calmer version" }]
      : []),
  ];
  const heading = title ?? item.title;
  const blurb = description ?? item.description ?? "";
  const deps = [...(item.dependencies ?? []), ...(item.devDependencies ?? [])];
  const dates = COMPONENT_DATES[name];

  return (
    <DocsPage
      as="article"
      rail={
        <DocsRail footer={<McpCard />}>
          <Toc items={toc} />
        </DocsRail>
      }
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(componentJsonLd(name)) }} />
      <Link
        href={`/components#${nav.groupSlug}`}
        className="mb-5 inline-flex items-center gap-1 text-[13px] text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
      >
        <ChevronLeft className="size-3.5" />
        Back to {nav.group}
      </Link>

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground"
      >
        <Link href="/components" className="transition-colors hover:text-foreground">
          Components
        </Link>
        <span aria-hidden className="text-muted-foreground/50">/</span>
        <Link href={`/components#${nav.groupSlug}`} className="transition-colors hover:text-foreground">
          {nav.group}
        </Link>
      </nav>

      {/* Title block */}
      <header className="mb-14 space-y-4">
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
          <CopyButton value={source} label="Copy source" className="h-6 border-border bg-background px-2 text-[11.5px]" />
        </div>
      </header>

      {/* Preview */}
      <section id="preview" className="scroll-mt-24 lg:scroll-mt-10 space-y-5">
        <SectionHeading title="Preview" />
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
      <section id="installation" className="mt-14 scroll-mt-24 lg:scroll-mt-10 space-y-5">
        <SectionHeading title="Installation" />
        <InstallSection
          name={name}
          target={target}
          source={source}
          dependencies={item.dependencies}
          devDependencies={item.devDependencies}
        />
      </section>

      {/* Usage */}
      <section id="usage" className="mt-14 scroll-mt-24 lg:scroll-mt-10 space-y-5">
        <SectionHeading title="Usage" />
        <CodeView code={usage} filename="app/page.tsx" showLineNumbers={false} />
      </section>

      {examples.length > 0 && (
        <section id="examples" className="mt-14 scroll-mt-24 lg:scroll-mt-10 space-y-10">
          <SectionHeading title="Examples" />
          {examples.map((ex, i) => (
            <div key={ex.file} id={`example-${ex.file}`} className="scroll-mt-24 lg:scroll-mt-10 space-y-3">
              <div className="space-y-1">
                <h3 className="text-[15px] font-semibold tracking-tight text-foreground">{ex.title}</h3>
                {ex.description && (
                  <p className="max-w-2xl text-[13.5px] leading-relaxed text-muted-foreground">{ex.description}</p>
                )}
              </div>
              <PreviewFrame
                preview={ex.preview}
                source={exampleSources[i]}
                filename={`${ex.file}.tsx`}
                scale={ex.scale}
                innerStretch={ex.innerStretch}
                previewClassName={ex.previewClassName}
                motionToggle={motionAware}
                compact
              />
            </div>
          ))}
        </section>
      )}

      {propsDoc && propsDoc.props.length > 0 && (
        <section id="props" className="mt-14 scroll-mt-24 lg:scroll-mt-10 space-y-5">
          <SectionHeading title="Props" />
          <PropsTable doc={propsDoc} />
        </section>
      )}

      {motionAware && (
        <section id="reduced-motion" className="mt-14 scroll-mt-24 lg:scroll-mt-10 space-y-5">
          <SectionHeading title="Reduced motion" />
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
    </DocsPage>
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

function SectionHeading({ title }: { title: string }) {
  return <h2 className="text-xl font-semibold leading-none tracking-tight text-foreground">{title}</h2>;
}
