"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Mounts its children only while they are near the viewport. The home page
 * runs a dozen live previews, several of them canvas or WebGL loops, so the
 * ones scrolled out of sight are unmounted instead of animating unseen.
 */
export function InView({
  children,
  className,
  rootMargin = "240px",
}: {
  children: ReactNode;
  className?: string;
  rootMargin?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin]);

  return (
    <div ref={ref} className={cn("h-full w-full", className)}>
      {visible ? children : null}
    </div>
  );
}
