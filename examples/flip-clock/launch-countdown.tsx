"use client";

import { useState } from "react";
import FlipClock from "@/packages/flip-clock/flip-clock";

export default function LaunchCountdown() {
  // Midnight on the next 1 January. Fixed for the life of the page.
  const [newYear] = useState(() => new Date(new Date().getFullYear() + 1, 0, 1));

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
        Doors open in
      </p>
      <FlipClock countdown targetDate={newYear} size="sm" />
    </div>
  );
}
