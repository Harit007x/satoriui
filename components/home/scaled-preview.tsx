"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Renders a full-size screen at a fixed design width and scales it down to
 * fit its container, like a thumbnail that is still real markup. The copy is
 * inert: it is a picture of the system, not a second working dashboard.
 */
export function ScaledPreview({
  children,
  width = 1200,
  className,
  scopeClass,
}: {
  children: ReactNode;
  /** Width the content is laid out at before scaling. */
  width?: number;
  className?: string;
  scopeClass?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const node = box.current;
    if (!node) return;
    const update = () => setScale(node.clientWidth / width);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div ref={box} className={cn("relative overflow-hidden", className)} aria-hidden>
      <div
        inert
        className={cn("pointer-events-none absolute left-0 top-0 origin-top-left select-none", scopeClass)}
        style={{ width, transform: `scale(${scale})`, opacity: scale ? 1 : 0 }}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Lays its children out at a fixed width and scales them to the container's
 * width, keeping them interactive. For components whose layout keys off the
 * viewport rather than their container, like the keyboard.
 */
export function FitToWidth({ children, width }: { children: ReactNode; width: number }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ scale: 0, height: 0 });

  useEffect(() => {
    const box = outer.current;
    const content = inner.current;
    if (!box || !content) return;
    const update = () =>
      setSize({ scale: Math.min(1, box.clientWidth / width), height: content.offsetHeight });
    update();
    const observer = new ResizeObserver(update);
    observer.observe(box);
    observer.observe(content);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div ref={outer} className="w-full" style={{ height: size.height * size.scale || undefined }}>
      <div
        ref={inner}
        className="origin-top-left"
        style={{ width, transform: `scale(${size.scale})`, opacity: size.scale ? 1 : 0 }}
      >
        {children}
      </div>
    </div>
  );
}
