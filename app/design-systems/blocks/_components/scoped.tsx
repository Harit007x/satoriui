"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { swallowPlaceholderLinks } from "./block-frame";
import { useBlockSystem } from "./system-context";

/**
 * A non-interactive, scaled-down live render of a block in the current
 * system, for the blocks index. The block lays out at 1/scale of the frame's
 * width, so its container queries pick the desktop layout, and is then scaled
 * down. The parent clips the height.
 */
export function ScopedThumb({ children, scale = 0.5 }: { children: ReactNode; scale?: number }) {
  const { current } = useBlockSystem();
  return (
    <div
      inert
      aria-hidden="true"
      onClickCapture={swallowPlaceholderLinks}
      className={cn("pointer-events-none bg-background p-4 text-foreground select-none", current.scopeClass)}
    >
      <div style={{ width: `${100 / scale}%`, transform: `scale(${scale})`, transformOrigin: "top left" }}>
        {children}
      </div>
    </div>
  );
}
