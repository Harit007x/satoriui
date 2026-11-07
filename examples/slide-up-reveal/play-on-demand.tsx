"use client";

import { useState } from "react";
import SlideUpReveal from "@/packages/slide-up-reveal/slide-up-reveal";

export default function PlayOnDemand() {
  const [sent, setSent] = useState(false);

  return (
    <div className="flex flex-col items-center gap-6">
      <SlideUpReveal trigger={sent} className="text-2xl font-medium text-foreground">
        Thanks, your order is on its way.
      </SlideUpReveal>
      <button
        type="button"
        onClick={() => setSent((s) => !s)}
        className="h-9 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
      >
        {sent ? "Reset" : "Place order"}
      </button>
    </div>
  );
}
