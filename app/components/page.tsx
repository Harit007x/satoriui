import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ComponentsNavbar, COMPONENT_COUNT, GITHUB_URL } from "@/utils/constants";
import { getRegistry } from "@/lib/registry";
import { pageMetadata } from "@/lib/seo";
import { McpCard } from "@/components/docs/mcp-card";
import { CopyButton } from "@/components/docs/copy-button";
import { Icons } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "Animated React components for shadcn/ui",
  description:
    "Every Satori UI component: interactive backgrounds, animated buttons, text animations and WebGL shaders for React, built with Tailwind CSS v4 and Motion. Free and open source.",
  path: "/components",
  og: "components",
});

export default function ComponentsHome() {
  const registry = getRegistry();
  const byName = new Map(registry.items.map((item) => [item.name, item]));
  const registryLine = `"@satoriui": "https://satoriui.site/r/{name}.json"`;

  return (
    <div className="flex gap-10 xl:gap-14">
      <div className="min-w-0 flex-1 py-8 lg:px-10 lg:py-10 xl:max-w-3xl 2xl:max-w-4xl">
        {/* Hero */}
        <header className="mb-12 space-y-5">
          <p className="eyebrow">Component library</p>
          <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
            Interactive components,
            <br />
            <span className="text-muted-foreground">ready to ship.</span>
          </h1>
          <p className="max-w-xl text-[15px] leading-relaxed text-muted-foreground">
            {COMPONENT_COUNT} production-ready React components built with Tailwind CSS and
            physics-based motion. Install any of them through the shadcn CLI and own the source.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href={ComponentsNavbar[0].items[0].path}
              className="inline-flex h-9 items-center gap-2 rounded-md bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
            >
              Browse components
              <ArrowRight className="size-4" />
            </Link>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center gap-2 rounded-md border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              <Icons.github className="size-4" />
              Star on GitHub
            </a>
          </div>
        </header>

        {/* Setup */}
        <section className="mb-14 rounded-xl border bg-card p-5 sm:p-6">
          <div className="mb-4 flex items-baseline gap-3">
            <span className="font-mono text-[11px] text-muted-foreground/60">00</span>
            <h2 className="text-lg font-semibold leading-none tracking-tight">One-time setup</h2>
          </div>
          <p className="mb-4 text-[13.5px] leading-relaxed text-muted-foreground">
            Add the Satori UI registry to the <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">registries</code>{" "}
            field of your <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">components.json</code>.
            After that, every component installs with a single command.
          </p>
          <div className="flex items-center gap-3 rounded-lg border bg-code px-3 py-2.5">
            <code className="thin-scrollbar flex-1 overflow-x-auto whitespace-nowrap font-mono text-[13px] text-foreground">
              {registryLine}
            </code>
            <CopyButton value={registryLine} />
          </div>
        </section>

        {/* Groups */}
        <div className="space-y-14">
          {ComponentsNavbar.map((group, gi) => (
            <section key={group.title} id={group.slug} className="scroll-mt-24">
              <div className="mb-5 flex items-end justify-between">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[11px] text-muted-foreground/60">
                    {String(gi + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-xl font-semibold leading-none tracking-tight">{group.title}</h2>
                </div>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {group.items.length} {group.items.length === 1 ? "component" : "components"}
                </span>
              </div>

              <ul className="grid gap-3 sm:grid-cols-2">
                {group.items.map((item) => {
                  const reg = item.name ? byName.get(item.name) : undefined;
                  return (
                    <li key={item.path}>
                      <Link
                        href={item.path}
                        className="group flex h-full flex-col justify-between gap-4 rounded-xl border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-md hover:shadow-black/[0.04]"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="text-[15px] font-medium text-foreground">
                              {item.title}
                            </h3>
                            {item.badge && (
                              <span className="rounded bg-green/15 px-1.5 py-px font-mono text-[9.5px] font-semibold uppercase tracking-wider text-green">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-[13px] leading-relaxed text-muted-foreground">
                            {reg?.description ?? ""}
                          </p>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] text-muted-foreground/70">
                            {item.name}
                          </span>
                          <ArrowUpRight className="size-4 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-60 shrink-0 xl:block">
        <div className="thin-scrollbar flex h-full flex-col gap-8 overflow-y-auto py-10">
          <nav aria-label="Groups">
            <p className="eyebrow mb-3">Groups</p>
            <ul className="border-l">
              {ComponentsNavbar.map((group) => (
                <li key={group.title}>
                  <a
                    href={`#${group.slug}`}
                    className="-ml-px flex items-center justify-between border-l border-transparent py-1 pl-4 text-[13px] text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                  >
                    {group.title}
                    <span className="font-mono text-[11px] text-muted-foreground/60">
                      {group.items.length}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <McpCard />
        </div>
      </aside>
    </div>
  );
}
