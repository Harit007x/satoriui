"use client";

import { useState } from "react";
import type { DesignSystemManifest } from "@/design-systems/types";
import { cn } from "@/lib/utils";
import { CodeView } from "./code-view";
import { CommandBox, MANAGERS, type PackageManager } from "./install-section";

const addCommand = (pm: PackageManager, name: string) =>
  ({
    pnpm: `pnpm dlx shadcn@latest add @satoriui/${name}`,
    npm: `npx shadcn@latest add @satoriui/${name}`,
    yarn: `yarn shadcn@latest add @satoriui/${name}`,
    bun: `bunx --bun shadcn@latest add @satoriui/${name}`,
  })[pm];

/** lib/utils.ts with tailwind-merge told about the system's font-size steps. */
function mergeSnippet(sizes: string[]) {
  const list = sizes.map((size) => `"${size}"`).join(", ");
  return `import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: [${list}] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}`;
}

/** The steps that take a fresh shadcn project to a themed one. */
export function DsInstall({ ds }: { ds: DesignSystemManifest }) {
  const [pm, setPm] = useState<PackageManager>("pnpm");
  const cssFile = `${ds.slug}.css`;

  return (
    <div className="space-y-8">
      <div className="flex justify-end">
        <div className="flex gap-1">
          {MANAGERS.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setPm(m)}
              className={cn(
                "h-7 rounded-md px-2.5 font-mono text-xs transition-colors",
                pm === m
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground",
              )}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <Step n={1} title="Add the system">
        <CommandBox command={addCommand(pm, ds.slug)} />
        <p className="text-[13px] leading-relaxed text-muted-foreground">
          One command installs the shadcn/ui foundation it restyles ({ds.foundation.length}{" "}
          primitives), the stylesheet at{" "}
          <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">styles/{cssFile}</code> and
          the extras under{" "}
          <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
            components/satori-ui/{ds.slug}/
          </code>
          . Primitives you already have are left alone.
        </p>
      </Step>

      <Step n={2} title="Import the stylesheet">
        <CodeView
          code={`@import "tailwindcss";\n@import "tw-animate-css";\n@import "../styles/${cssFile}";`}
          filename="app/globals.css"
          showLineNumbers={false}
        />
        <p className="text-[13px] leading-relaxed text-muted-foreground">
          The file carries its own{" "}
          <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">@theme</code> and{" "}
          <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">@utility</code> blocks, so
          it has to be imported where Tailwind can see it.
        </p>
      </Step>

      <Step n={3} title="Scope it">
        <CodeView
          code={`<html lang="en" className="${ds.scopeClass}">`}
          filename="app/layout.tsx"
          showLineNumbers={false}
        />
        <p className="text-[13px] leading-relaxed text-muted-foreground">
          Every token lives under{" "}
          <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">.{ds.scopeClass}</code>.
          On <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">html</code> it themes
          the whole app. On a subtree it themes that subtree, and anything that portals out of it
          (dialogs, menus, tooltips) needs the class too.
        </p>
      </Step>

      <Step n={4} title="Load the fonts">
        <CodeView code={ds.fontSetup.code} filename="app/layout.tsx" showLineNumbers={false} />
        <p className="text-[13px] leading-relaxed text-muted-foreground">{ds.fontSetup.note}</p>
      </Step>

      {ds.textSizes.length > 0 && (
        <Step n={5} title="Teach cn() the type scale">
          <CodeView code={mergeSnippet(ds.textSizes)} filename="lib/utils.ts" showLineNumbers={false} />
          <p className="text-[13px] leading-relaxed text-muted-foreground">
            Out of the box, tailwind-merge reads{" "}
            <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">text-{ds.textSizes[0]}</code>{" "}
            as a text colour and silently drops it from{" "}
            <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
              cn(&quot;text-{ds.textSizes[0]}&quot;, &quot;text-foreground&quot;)
            </code>
            . The extras do not depend on this, but your own code will.
          </p>
        </Step>
      )}
    </div>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2.5">
        <span className="inline-flex size-5 items-center justify-center rounded-full border bg-background font-mono text-[11px] text-muted-foreground">
          {n}
        </span>
        <h3 className="text-sm font-medium text-foreground">{title}</h3>
      </div>
      {children}
    </div>
  );
}
