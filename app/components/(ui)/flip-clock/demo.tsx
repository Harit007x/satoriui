"use client";
import FlipClock from "@/packages/flip-clock/flip-clock";
import { useEffect, useState } from "react";

function useIsMdUp() {
  const [isMdUp, setIsMdUp] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const handleChange = () => setIsMdUp(mediaQuery.matches);
    handleChange();
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return isMdUp;
}

/** Renders the clock at a size that fits the viewport. */
export default function FlipClockPreview() {
  const isMdUp = useIsMdUp();
  return isMdUp ? <FlipClock /> : <FlipClock size="sm" />;
}
