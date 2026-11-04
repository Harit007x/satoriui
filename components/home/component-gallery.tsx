"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { CopyButton } from "@/components/docs/copy-button";
import { cn } from "@/lib/utils";
import { InView } from "./in-view";
import { PREVIEWS } from "./previews";

export type GalleryItem = {
  name: string;
  title: string;
  path: string;
  group: string;
  groupSlug: string;
  description: string;
  badge?: string;
};

export function ComponentGallery({ items }: { items: GalleryItem[] }) {
  const groups = useMemo(() => {
    const seen = new Map<string, string>();
    for (const item of items) seen.set(item.groupSlug, item.group);
    return [...seen].map(([slug, title]) => ({ slug, title }));
  }, [items]);

  const [filter, setFilter] = useState("all");
  const columns = useColumnCount();
  const shown = filter === "all" ? items : items.filter((item) => item.groupSlug === filter);

  return (
    <div className="px-3 pb-14 sm:px-6">
      <div
        role="tablist"
        aria-label="Filter components"
        className="thin-scrollbar -mx-3 mb-6 flex gap-1.5 overflow-x-auto px-3 pb-1 sm:mx-0 sm:px-0"
      >
        {[{ slug: "all", title: "All" }, ...groups].map((group) => {
          const count =
            group.slug === "all" ? items.length : items.filter((i) => i.groupSlug === group.slug).length;
          const selected = filter === group.slug;
          return (
            <button
              key={group.slug}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setFilter(group.slug)}
              className={cn(
                "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-[13px] transition-colors",
                selected
                  ? "border-foreground bg-foreground text-background"
                  : "bg-background text-muted-foreground hover:border-foreground/25 hover:text-foreground",
              )}
            >
              {group.title}
              <span className={cn("font-mono text-[10.5px]", selected ? "text-background/60" : "text-muted-foreground/60")}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid select-none gap-4" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
        {distribute(shown, columns).map((column, i) => (
          <div key={i} className="flex min-w-0 flex-col gap-4">
            {column.map((item) => (
              <GalleryCard key={item.name} item={item} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const COLUMN_QUERIES = ["(min-width: 1024px)", "(min-width: 640px)"];

function subscribeToWidth(onChange: () => void) {
  const lists = COLUMN_QUERIES.map((q) => window.matchMedia(q));
  lists.forEach((l) => l.addEventListener("change", onChange));
  return () => lists.forEach((l) => l.removeEventListener("change", onChange));
}

/** 3 columns on desktop, 2 on tablets, 1 on phones. The server renders 3. */
function useColumnCount() {
  return useSyncExternalStore(
    subscribeToWidth,
    () => (window.matchMedia(COLUMN_QUERIES[0]).matches ? 3 : window.matchMedia(COLUMN_QUERIES[1]).matches ? 2 : 1),
    () => 3,
  );
}

/** Rough rendered height: the preview well plus the card's text block. */
function estimateHeight(item: GalleryItem) {
  const match = PREVIEWS[item.name]?.height.match(/h-(\d+)|h-\[(\d+(?:\.\d+)?)rem\]/);
  const rem = match ? (match[1] ? Number(match[1]) / 4 : Number(match[2])) : 12;
  return rem * 16 + 112;
}

/**
 * Masonry without CSS columns: each card goes to the shortest column so far,
 * which keeps the columns level and the reading order roughly left to right.
 */
function distribute(items: GalleryItem[], count: number) {
  const columns: GalleryItem[][] = Array.from({ length: count }, () => []);
  const heights = new Array<number>(count).fill(0);
  for (const item of items) {
    const shortest = heights.indexOf(Math.min(...heights));
    columns[shortest].push(item);
    heights[shortest] += estimateHeight(item);
  }
  return columns;
}

function GalleryCard({ item }: { item: GalleryItem }) {
  const preview = PREVIEWS[item.name];
  const [run, setRun] = useState(0);
  const command = `npx shadcn@latest add @satoriui/${item.name}`;

  return (
    <article className="group overflow-hidden rounded-2xl border bg-card p-1.5 transition-shadow hover:shadow-lg hover:shadow-black/[0.04] dark:hover:shadow-black/40">
      <div
        className={cn(
          "relative touch-manipulation overflow-hidden rounded-xl",
          preview?.height ?? "h-48",
          preview?.dark ? "bg-black" : "border hatch-fill bg-background",
        )}
      >
        {preview && (
          <InView>
            <div
              key={run}
              className={cn("flex h-full w-full items-center justify-center", !preview.dark && "p-5")}
            >
              {preview.node}
            </div>
          </InView>
        )}

        <div className="pointer-events-none absolute inset-x-2.5 top-2.5 flex items-start justify-between">
          {item.badge ? (
            <span className="rounded-full border border-green/30 bg-background/80 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-green backdrop-blur">
              {item.badge}
            </span>
          ) : (
            <span />
          )}
          {preview?.replay && (
            <button
              type="button"
              onClick={() => setRun((n) => n + 1)}
              aria-label={`Replay ${item.title}`}
              className="pointer-events-auto inline-flex size-7 items-center justify-center rounded-full border bg-background/80 text-muted-foreground opacity-0 backdrop-blur transition-all hover:text-foreground focus-visible:opacity-100 group-hover:opacity-100"
            >
              <RotateCcw className="size-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="flex items-start justify-between gap-3 px-2.5 pb-2 pt-3">
        <div className="min-w-0 space-y-1">
          <Link
            href={item.path}
            className="inline-flex items-center gap-1 text-[15px] font-medium tracking-tight text-foreground hover:underline hover:underline-offset-4"
          >
            {item.title}
            <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform group-hover:-translate-y-px group-hover:translate-x-px" />
          </Link>
          <p className="line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">{item.description}</p>
        </div>
        <CopyButton value={command} className="mt-0.5 shrink-0" />
      </div>
    </article>
  );
}
