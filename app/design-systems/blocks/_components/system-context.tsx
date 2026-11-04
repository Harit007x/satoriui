"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type SystemOption = {
  slug: string;
  title: string;
  scopeClass: string;
  /** Two swatches for the switcher: the action colour and the emphasis. */
  swatch: [string, string];
};

type Ctx = {
  systems: SystemOption[];
  current: SystemOption;
  setSlug: (slug: string) => void;
};

const SystemContext = createContext<Ctx | null>(null);

/**
 * Holds the design system every block preview renders in. It lives in the
 * blocks layout, so the choice survives moving between block pages: pick
 * Skita once and every block you open is a Skita screen.
 */
export function BlockSystemProvider({
  systems,
  children,
}: {
  systems: SystemOption[];
  children: ReactNode;
}) {
  const [slug, setSlug] = useState(systems[0]?.slug ?? "");
  const current = systems.find((s) => s.slug === slug) ?? systems[0];
  return (
    <SystemContext.Provider value={{ systems, current, setSlug }}>{children}</SystemContext.Provider>
  );
}

export function useBlockSystem() {
  const ctx = useContext(SystemContext);
  if (!ctx) throw new Error("useBlockSystem must be used inside BlockSystemProvider");
  return ctx;
}

/** A segmented switch between the design systems. */
export function SystemSwitcher({ className }: { className?: string }) {
  const { systems, current, setSlug } = useBlockSystem();
  return (
    <div
      role="radiogroup"
      aria-label="Design system"
      className={cn("inline-flex items-center gap-0.5 rounded-lg bg-muted p-0.5", className)}
    >
      {systems.map((s) => {
        const active = s.slug === current.slug;
        return (
          <button
            key={s.slug}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setSlug(s.slug)}
            className={cn(
              "inline-flex h-7 items-center gap-2 rounded-md px-2.5 text-xs font-medium transition-all",
              active
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <span aria-hidden className="flex overflow-hidden rounded-[3px] border border-foreground/15">
              <span className="block size-2.5" style={{ backgroundColor: s.swatch[0] }} />
              <span className="block size-2.5" style={{ backgroundColor: s.swatch[1] }} />
            </span>
            {s.title}
          </button>
        );
      })}
    </div>
  );
}
