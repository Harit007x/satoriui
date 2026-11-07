"use client";

import { useState, type MouseEvent, type ReactNode } from "react";
import { Code2, Eye, Moon, Sun } from "lucide-react";
import { CodeView } from "@/components/docs/code-view";
import { CopyButton } from "@/components/docs/copy-button";
import { cn } from "@/lib/utils";
import { usePreviewTheme } from "@/lib/preview-theme";
import { SystemSwitcher, useBlockSystem, useSystemFade } from "./system-context";

export type BlockFile = { path: string; code: string };

/**
 * Sample data in blocks links to "#". Inside the docs that would jump the
 * page to the top, so the frame swallows those clicks.
 */
export function swallowPlaceholderLinks(e: MouseEvent) {
  const link = (e.target as HTMLElement).closest("a");
  if (link?.getAttribute("href") === "#") e.preventDefault();
}

/**
 * A live block with a design-system switch. The block is rendered once; the
 * switch only changes the scope class around it, which is the whole point:
 * the markup never changes, the system does.
 */
export function BlockFrame({ preview, files }: { preview: ReactNode; files: BlockFile[] }) {
  const { current } = useBlockSystem();
  const fadeRef = useSystemFade<HTMLDivElement>();
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const previewTheme = usePreviewTheme();
  const dark = previewTheme.dark;
  const [file, setFile] = useState(0);
  const active = files[file] ?? files[0];

  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-sm shadow-black/[0.03]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b px-2 py-2">
        <div role="tablist" aria-label="Preview or code" className="flex items-center gap-0.5 rounded-md bg-muted p-0.5">
          {(
            [
              { id: "preview", label: "Preview", icon: Eye },
              { id: "code", label: "Code", icon: Code2 },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              role="tab"
              type="button"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={cn(
                "inline-flex h-7 items-center gap-1.5 rounded-[5px] px-2.5 text-xs font-medium transition-all",
                tab === id ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon className="size-3.5" />
              {label}
            </button>
          ))}
        </div>

        {tab === "preview" ? (
          <div className="flex items-center gap-1">
            <SystemSwitcher />
            <button
              type="button"
              onClick={previewTheme.toggle}
              aria-label={dark ? "Preview in light mode" : "Preview in dark mode"}
              title={dark ? "Light preview" : "Dark preview"}
              className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              {dark ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
            </button>
          </div>
        ) : (
          <CopyButton value={active.code} label="Copy" />
        )}
      </div>

      {tab === "preview" ? (
        <div className={previewTheme.className}>
          {/* The scope class is the only thing the switch changes. */}
          <div
            onClickCapture={swallowPlaceholderLinks}
            className={cn("bg-background p-3 text-foreground transition-colors sm:p-5", current.scopeClass)}
          >
            <div ref={fadeRef}>{preview}</div>
          </div>
        </div>
      ) : (
        <div>
          {files.length > 1 && (
            <div className="flex gap-1 border-b px-2 py-1.5">
              {files.map((f, i) => (
                <button
                  key={f.path}
                  type="button"
                  onClick={() => setFile(i)}
                  className={cn(
                    "h-7 rounded-md px-2.5 font-mono text-xs transition-colors",
                    i === file ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {f.path.split("/").pop()}
                </button>
              ))}
            </div>
          )}
          <CodeView
            key={active.path}
            code={active.code}
            filename={active.path}
            collapsedHeight={560}
            className="rounded-none border-0"
          />
        </div>
      )}
    </div>
  );
}
