import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { BLOCKS, getBlock } from "@/design-systems/blocks/manifest";
import { hasBlock, renderBlock } from "@/design-systems/blocks/registry";
import { DESIGN_SYSTEMS } from "@/design-systems";
import { readDesignSystemFile } from "@/lib/design-systems";
import { CodeView } from "@/components/docs/code-view";
import { CommandBox } from "@/components/docs/install-section";
import { BlockFrame } from "../_components/block-frame";

type Params = { name: string };

export function generateStaticParams(): Params[] {
  return BLOCKS.map((b) => ({ name: b.name }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { name } = await params;
  const block = getBlock(name);
  if (!block) return {};
  return { title: `${block.title} block`, description: block.description };
}

export default async function BlockPage({ params }: { params: Promise<Params> }) {
  const { name } = await params;
  const block = getBlock(name);
  if (!block || !hasBlock(block.name)) notFound();

  const files = block.files.map((file) => ({
    path: `components/satori-ui/blocks/${file}`,
    code: readDesignSystemFile("blocks", file),
  }));
  const index = BLOCKS.findIndex((b) => b.name === block.name);
  const next = BLOCKS[(index + 1) % BLOCKS.length];

  return (
    <div className="min-w-0 py-8 lg:px-10 lg:py-10 2xl:max-w-6xl">
      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-[12.5px] text-muted-foreground">
        <Link href="/design-systems" className="transition-colors hover:text-foreground">
          Design systems
        </Link>
        <ChevronRight className="size-3" />
        <Link href="/design-systems/blocks" className="transition-colors hover:text-foreground">
          Blocks
        </Link>
        <ChevronRight className="size-3" />
        <span className="text-foreground">{block.title}</span>
      </nav>

      <header className="mb-8 space-y-3">
        <h1 className="text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
          {block.title}
        </h1>
        <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">{block.description}</p>
      </header>

      <BlockFrame preview={renderBlock(block.name)} files={files} />

      <section className="mt-12 space-y-5">
        <h2 className="text-xl font-semibold tracking-tight">Installation</h2>
        <ol className="space-y-6">
          <li className="space-y-2.5">
            <p className="text-[13.5px] text-muted-foreground">
              <span className="font-medium text-foreground">1. Install a design system</span> if the
              project does not have one yet:{" "}
              {DESIGN_SYSTEMS.map((ds, i) => (
                <span key={ds.slug}>
                  {i > 0 && (i === DESIGN_SYSTEMS.length - 1 ? " or " : ", ")}
                  <Link href={`/design-systems/${ds.slug}#installation`} className="font-medium text-foreground underline-offset-4 hover:underline">
                    {ds.title}
                  </Link>
                </span>
              ))}
              .
            </p>
          </li>
          <li className="space-y-2.5">
            <p className="text-[13.5px] text-muted-foreground">
              <span className="font-medium text-foreground">2. Add the block.</span> It installs to{" "}
              <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">components/satori-ui/blocks/</code>{" "}
              with the shadcn/ui primitives it uses.
            </p>
            <CommandBox command={`npx shadcn@latest add @satoriui/${block.name}`} />
          </li>
          <li className="space-y-2.5">
            <p className="text-[13.5px] text-muted-foreground">
              <span className="font-medium text-foreground">3. Render it inside the system&apos;s scope.</span>{" "}
              With the scope class on <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">&lt;html&gt;</code>{" "}
              there is nothing more to do. To try another system, change the class.
            </p>
            <CodeView
              code={`import { ${block.exportName} } from "@/components/satori-ui/blocks/${block.files[0].replace(/\.tsx$/, "")}";

export default function Page() {
  return <${block.exportName} />;
}`}
              filename="app/page.tsx"
            />
          </li>
        </ol>
      </section>

      <section className="mt-12 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">How it adapts</h2>
        <p className="max-w-2xl text-[13.5px] leading-relaxed text-muted-foreground">
          The block uses stock shadcn/ui primitives, which every system re-skins, plus the shared{" "}
          <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">ds-*</code> utilities for
          the few things shadcn has no name for: the app frame, page titles, KPI numbers, data labels
          and the one emphasised surface. Each system defines those utilities identically and sets the
          variables they read. The same <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">ds-stat</code>{" "}
          is a 32px bold SF Pro number in Cueit and an Instrument Sans one in Skita; the same{" "}
          <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">ds-shell-panel</code> sits
          flat on Cueit&apos;s canvas and is an inset, ringed sheet in Skita.
        </p>
      </section>

      {next && next.name !== block.name && (
        <div className="mt-16 border-t pt-8">
          <Link
            href={`/design-systems/blocks/${next.name}`}
            className="group flex items-center justify-between gap-3 rounded-xl border bg-card p-4 transition-colors hover:border-foreground/20 hover:bg-accent/40"
          >
            <span className="min-w-0">
              <span className="eyebrow block">Next block</span>
              <span className="block text-sm font-medium text-foreground">{next.title}</span>
            </span>
            <ChevronRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      )}
    </div>
  );
}
