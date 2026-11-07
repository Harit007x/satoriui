"use client";

import { useRef } from "react";
import ScrollTracker from "@/packages/scroll-tracker/scroll-tracker";

const PARAGRAPHS = [
  "Release notes are the one document every customer opens. They decide whether an update feels like progress or like churn.",
  "Write them for the person who skipped the last three. Lead with what changed for them, then how to use it, then anything they have to do.",
  "Keep each entry to a sentence or two. If it needs more, it needs a page of its own, and the note links to it.",
  "Group by what people do, not by which team shipped it. Nobody searches the changelog for the platform team.",
  "Date every release, and never edit an old one except to fix a mistake. The history is the point.",
];

export default function ScrollingPanel() {
  const panel = useRef<HTMLDivElement>(null);

  return (
    // The tracker pins to the nearest positioned parent: this relative wrapper.
    <div className="relative w-full max-w-md overflow-hidden rounded-xl border bg-card">
      <ScrollTracker container={panel} thickness={3} color="#10b981" />
      <div ref={panel} className="h-64 space-y-4 overflow-y-auto p-6 text-[14px] leading-relaxed text-muted-foreground">
        <h3 className="text-base font-semibold text-foreground">Writing release notes</h3>
        {PARAGRAPHS.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </div>
  );
}
