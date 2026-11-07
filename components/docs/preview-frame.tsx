"use client";

import { ReactNode, useState } from "react";
import { MotionConfig } from "motion/react";
import { Code2, Eye, Moon, RotateCcw, Snail, Sun } from "lucide-react";
import { useMotionPreference } from "@/lib/motion-preference";
import { usePreviewTheme } from "@/lib/preview-theme";
import { cn } from "@/lib/utils";
import { CodeView } from "./code-view";
import { CopyButton } from "./copy-button";

type PreviewFrameProps = {
  preview: ReactNode;
  source: string;
  filename: string;
  /** CSS zoom applied to the preview. Values <= 0 are treated as 1. */
  scale?: number;
  innerStretch?: boolean;
  /** Shown instead of the live preview on small screens. */
  mobilePreviewImage?: string;
  /** Extra classes for the preview surface. */
  previewClassName?: string;
  /** A design-system scope class (e.g. "ds-cueit") applied to the surface. */
  scopeClass?: string;
  /** Shorter minimum height, for demos that are small by nature. */
  compact?: boolean;
  /**
   * Show the reduced-motion toggle. The preview is wrapped in a MotionConfig,
   * which every Satori component reads when its reducedMotion prop is "user".
   */
  motionToggle?: boolean;
};

export function PreviewFrame({
  preview,
  source,
  filename,
  scale = 1,
  innerStretch,
  mobilePreviewImage,
  previewClassName,
  scopeClass,
  compact,
  motionToggle,
}: PreviewFrameProps) {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const previewTheme = usePreviewTheme();
  const dark = previewTheme.dark;
  const [replayKey, setReplayKey] = useState(0);
  const zoom = scale && scale > 0 ? scale : 1;
  const motion = useMotionPreference();

  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-sm shadow-black/[0.03]">
      {/* Toolbar */}
      <div className="flex h-11 items-center justify-between border-b px-2">
        <div
          role="tablist"
          aria-label="Preview or code"
          className="flex items-center gap-0.5 rounded-md bg-muted p-0.5"
        >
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
                tab === id
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon className="size-3.5" />
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-0.5">
          {tab === "preview" ? (
            <>
              {motionToggle && (
                <button
                  type="button"
                  aria-pressed={motion.reduced}
                  onClick={() => {
                    motion.toggle();
                    // Replay so entrance animations show in the new mode.
                    setReplayKey((k) => k + 1);
                  }}
                  title={
                    motion.reduced
                      ? "Showing the reduced-motion version. Click for full motion."
                      : "Preview what visitors with \"reduce motion\" turned on will see."
                  }
                  className={cn(
                    "inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-xs font-medium transition-colors",
                    motion.reduced
                      ? "bg-foreground text-background hover:bg-foreground/90"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground",
                  )}
                >
                  <Snail className="size-3.5" />
                  <span className="hidden sm:inline">Reduced motion</span>
                </button>
              )}
              <button
                type="button"
                onClick={previewTheme.toggle}
                aria-pressed={previewTheme.overridden}
                aria-label={dark ? "Preview in light mode" : "Preview in dark mode"}
                title={dark ? "Light preview" : "Dark preview"}
                className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                {dark ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => setReplayKey((k) => k + 1)}
                aria-label="Replay animation"
                title="Replay"
                className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <RotateCcw className="size-3.5" />
              </button>
            </>
          ) : (
            <CopyButton value={source} label="Copy" />
          )}
        </div>
      </div>

      {/* Body */}
      {tab === "preview" ? (
        <div className={previewTheme.className}>
          <div
            className={cn(
              "relative bg-background text-foreground transition-colors",
              scopeClass,
              previewClassName,
            )}
          >
            {mobilePreviewImage && (
              <div className="block md:hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={mobilePreviewImage}
                  alt="Component preview"
                  className="h-auto w-full object-contain"
                  loading="lazy"
                />
              </div>
            )}
            <div
              className={cn(
                "w-full justify-center p-6 sm:p-8",
                compact ? "min-h-[240px]" : "min-h-[420px]",
                mobilePreviewImage ? "hidden md:flex" : "flex",
                innerStretch ? "items-stretch" : "items-center",
              )}
            >
              <div
                key={replayKey}
                style={{ zoom }}
                className={cn(
                  "flex w-full justify-center",
                  innerStretch ? "items-stretch" : "items-center",
                )}
              >
                {motionToggle ? (
                  <MotionConfig reducedMotion={motion.reduced ? "always" : "never"}>
                    {preview}
                  </MotionConfig>
                ) : (
                  preview
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <CodeView
          code={source}
          filename={filename}
          collapsedHeight={520}
          className="rounded-none border-0"
        />
      )}
    </div>
  );
}
