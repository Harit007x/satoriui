"use client";

import { useState } from "react";
import BlurReveal from "@/packages/blur-reveal/blur-reveal";

export default function Toggle() {
  const [shown, setShown] = useState(true);

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex h-8 items-center">
        <BlurReveal trigger={shown} className="text-xl text-foreground">
          Your changes are saved.
        </BlurReveal>
      </div>
      <button
        type="button"
        onClick={() => setShown((s) => !s)}
        className="h-9 rounded-md border bg-background px-4 text-sm font-medium text-foreground hover:bg-accent"
      >
        {shown ? "Hide" : "Show again"}
      </button>
    </div>
  );
}
