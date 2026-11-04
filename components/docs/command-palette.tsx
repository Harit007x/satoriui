"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CornerDownLeft, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { SideNavItem, SideNavbar } from "@/utils/types";

type Entry = SideNavItem & { group: string };

type CommandPaletteProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  gettingStarted: SideNavItem[];
  designSystems?: SideNavItem[];
  groups: SideNavbar[];
};

export function CommandPalette({
  open,
  onOpenChange,
  gettingStarted,
  designSystems = [],
  groups,
}: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const entries = useMemo<Entry[]>(
    () => [
      ...gettingStarted.map((i) => ({ ...i, group: "Getting started" })),
      ...designSystems.map((i) => ({ ...i, group: "Design systems" })),
      ...groups.flatMap((g) => g.items.map((i) => ({ ...i, group: g.title }))),
    ],
    [gettingStarted, designSystems, groups],
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.group.toLowerCase().includes(q) ||
        (e.name ?? "").includes(q),
    );
  }, [entries, query]);

  // Reset on open and focus the input.
  useEffect(() => {
    if (open) {
      setQuery("");
      setCursor(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => setCursor(0), [query]);

  // Keep the highlighted row in view.
  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-index="${cursor}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [cursor]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onOpenChange]);

  const go = (entry: Entry) => {
    onOpenChange(false);
    router.push(entry.path);
  };

  if (!open) return null;

  // Group results while preserving order.
  const grouped = results.reduce<Record<string, Entry[]>>((acc, e) => {
    (acc[e.group] ??= []).push(e);
    return acc;
  }, {});
  let runningIndex = -1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search components"
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
    >
      <div
        className="absolute inset-0 bg-background/60 backdrop-blur-sm animate-in fade-in-0 duration-150"
        onClick={() => onOpenChange(false)}
      />
      <div className="relative w-full max-w-xl overflow-hidden rounded-xl border bg-popover shadow-2xl shadow-black/10 animate-in fade-in-0 zoom-in-95 duration-150">
        <div className="flex items-center gap-2 border-b px-3">
          <Search className="size-4 text-muted-foreground" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setCursor((c) => Math.min(c + 1, results.length - 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setCursor((c) => Math.max(c - 1, 0));
              } else if (e.key === "Enter" && results[cursor]) {
                e.preventDefault();
                go(results[cursor]);
              }
            }}
            placeholder="Search components…"
            className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          <kbd className="rounded border bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">
            Esc
          </kbd>
        </div>

        <div ref={listRef} className="thin-scrollbar max-h-[55vh] overflow-y-auto p-2">
          {results.length === 0 && (
            <p className="px-3 py-8 text-center text-sm text-muted-foreground">
              No components match “{query}”.
            </p>
          )}
          {Object.entries(grouped).map(([group, items]) => (
            <div key={group} className="mb-1">
              <p className="eyebrow px-3 py-1.5">{group}</p>
              {items.map((item) => {
                runningIndex += 1;
                const index = runningIndex;
                return (
                  <button
                    key={item.path}
                    type="button"
                    data-index={index}
                    onMouseEnter={() => setCursor(index)}
                    onClick={() => go(item)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors",
                      cursor === index ? "bg-accent text-foreground" : "text-foreground/80",
                    )}
                  >
                    <span className="flex-1">{item.title}</span>
                    {item.badge && (
                      <span className="rounded bg-green/15 px-1.5 py-px font-mono text-[9.5px] font-semibold uppercase tracking-wider text-green">
                        {item.badge}
                      </span>
                    )}
                    <span className="font-mono text-[11px] text-muted-foreground/70">
                      {item.name ?? item.path.replace("/components", "") ?? ""}
                    </span>
                    {cursor === index && (
                      <CornerDownLeft className="size-3.5 text-muted-foreground" />
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-4 border-t px-3 py-2 text-[11px] text-muted-foreground">
          <span>
            <kbd className="rounded border bg-muted px-1">↑</kbd>{" "}
            <kbd className="rounded border bg-muted px-1">↓</kbd> navigate
          </span>
          <span>
            <kbd className="rounded border bg-muted px-1">↵</kbd> open
          </span>
        </div>
      </div>
    </div>
  );
}
