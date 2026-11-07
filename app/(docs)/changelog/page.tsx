import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Rss } from "lucide-react";
import { cn } from "@/lib/utils";
import { CHANGELOG, entryId, type ChangeKind } from "@/lib/changelog";
import { formatDate } from "@/lib/component-dates";
import { flattenComponentsNav } from "@/utils/constants";
import { pageMetadata } from "@/lib/seo";
import { DocsPage } from "@/components/docs/docs-page";

const base = pageMetadata({
  title: "Changelog",
  description: "New components, improvements and fixes in Satori UI, newest first. Follow along with RSS.",
  path: "/changelog",
  og: "changelog",
});

export const metadata: Metadata = {
  ...base,
  alternates: {
    ...base.alternates,
    types: { "application/rss+xml": [{ url: "/changelog/rss.xml", title: "Satori UI changelog" }] },
  },
};

const KIND_LABEL: Record<ChangeKind, string> = {
  new: "New",
  improved: "Improved",
  changed: "Changed",
  fixed: "Fixed",
  removed: "Removed",
};
const KIND_STYLE: Record<ChangeKind, string> = {
  new: "border-green/30 bg-green/10 text-green",
  improved: "border-primary/30 bg-primary/10 text-primary",
  changed: "border-orange/50 bg-orange/15 text-foreground",
  fixed: "border-border bg-muted text-muted-foreground",
  removed: "border-red/30 bg-red/10 text-red",
};

export default function ChangelogPage() {
  const nav = new Map(flattenComponentsNav().flatMap((n) => (n.name ? [[n.name, n] as const] : [])));

  return (
    <DocsPage as="article">
      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-[12.5px] text-muted-foreground">
        <Link href="/components" className="transition-colors hover:text-foreground">
          Docs
        </Link>
        <ChevronRight className="size-3" aria-hidden />
        <span className="text-foreground">Changelog</span>
      </nav>

      <header className="mb-12 space-y-4">
        <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">Changelog</h1>
        <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          New components, improvements and fixes, newest first.
        </p>
        <a
          href="/changelog/rss.xml"
          className="inline-flex h-7 items-center gap-1.5 rounded-md border bg-background px-2.5 text-[12px] text-muted-foreground transition-colors hover:border-foreground/20 hover:text-foreground"
        >
          <Rss className="size-3.5" aria-hidden />
          Subscribe with RSS
        </a>
      </header>

      <ol className="relative space-y-14 border-l pl-6 sm:pl-8">
        {CHANGELOG.map((entry) => (
          <li key={entryId(entry)} id={entryId(entry)} className="relative scroll-mt-24 lg:scroll-mt-10">
            <span
              aria-hidden
              className="absolute -left-[calc(1.5rem+4.5px)] top-1.5 size-2 rounded-full bg-primary ring-4 ring-background sm:-left-[calc(2rem+4.5px)]"
            />
            <time dateTime={entry.date} className="font-mono text-[12px] text-muted-foreground">
              {formatDate(entry.date)}
            </time>
            <h2 className="mt-1.5 text-xl font-semibold tracking-tight">
              <a href={`#${entryId(entry)}`} className="hover:underline">
                {entry.title}
              </a>
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{entry.summary}</p>

            <ul className="mt-5 space-y-3">
              {entry.changes.map((change) => (
                <li key={change.text} className="flex gap-3 text-[14px] leading-relaxed">
                  <span
                    className={cn(
                      "mt-0.5 inline-flex h-5 w-[4.75rem] shrink-0 items-center justify-center rounded-full border font-mono text-[10px] font-semibold uppercase tracking-wider",
                      KIND_STYLE[change.kind],
                    )}
                  >
                    {KIND_LABEL[change.kind]}
                  </span>
                  <div className="min-w-0">
                    <p className="text-foreground/90">{change.text}</p>
                    {change.components && change.components.length > 0 && (
                      <p className="mt-1.5 flex flex-wrap gap-1.5">
                        {change.components.map((name) => {
                          const item = nav.get(name);
                          return item ? (
                            <Link
                              key={name}
                              href={item.path}
                              className="inline-flex h-6 items-center rounded-md border bg-muted/50 px-2 text-[11.5px] text-muted-foreground transition-colors hover:border-foreground/20 hover:text-foreground"
                            >
                              {item.title}
                            </Link>
                          ) : null;
                        })}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </DocsPage>
  );
}
