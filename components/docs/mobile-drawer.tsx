"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  MotionConfig,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type PanInfo,
} from "motion/react";
import { X } from "lucide-react";
import { Logo } from "@/components/logo";

/* Settles quickly with a hint of give, like a native sheet. */
const SPRING = { type: "spring", stiffness: 420, damping: 40, mass: 0.8 } as const;
/** Used until the panel has been measured; wider than the panel can be. */
const FALLBACK_WIDTH = 360;

type MobileDrawerProps = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
};

/**
 * The docs navigation on screens below lg: a panel that springs in from the
 * left over a dimmed page.
 *
 * - Swipe or drag it left to close. Past a third of its width, or with a
 *   quick flick, it closes; otherwise it springs back.
 * - The dim behind follows the panel, so it lightens as the panel is dragged away.
 * - Escape, the close button and a tap on the dim close it.
 * - While open, focus stays inside and moves to the close button; on close it
 *   returns to whatever opened the drawer (the menu button). While closed the
 *   whole drawer is inert, so its links are out of the Tab order.
 * - Its groups rise in one after another each time it opens (globals.css,
 *   [data-drawer-open]).
 */
export function MobileDrawer({ open, onClose, children }: MobileDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  // x in px, 0 when open. Closed sits a little past the panel's width so its shadow is hidden too.
  const closedX = () => -((panelRef.current?.offsetWidth ?? FALLBACK_WIDTH) + 24);
  const x = useMotionValue(-FALLBACK_WIDTH - 24);
  const dim = useTransform(x, (v) => Math.min(1, Math.max(0, 1 + v / -closedX())));
  const reduce = useReducedMotion();

  // Slide in or out whenever `open` changes, from wherever a drag left it.
  useEffect(() => {
    const controls = animate(x, open ? 0 : closedX(), reduce ? { duration: 0 } : SPRING);
    return () => controls.stop();
  }, [open, reduce, x]);

  // Focus: in on open, back on close.
  useEffect(() => {
    if (open) {
      returnFocusRef.current = document.activeElement as HTMLElement | null;
      closeRef.current?.focus({ preventScroll: true });
    } else if (returnFocusRef.current) {
      returnFocusRef.current.focus({ preventScroll: true });
      returnFocusRef.current = null;
    }
  }, [open]);

  // Escape closes; Tab cycles within the panel.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const width = panelRef.current?.offsetWidth ?? FALLBACK_WIDTH;
    if (info.offset.x < -width / 3 || info.velocity.x < -500) onClose();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="fixed inset-0 z-50 lg:hidden"
        style={{ pointerEvents: open ? "auto" : "none" }}
        inert={!open}
        data-drawer-open={open || undefined}
      >
        <motion.div aria-hidden className="absolute inset-0 bg-black/50" style={{ opacity: dim }} onClick={onClose} />

        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Documentation navigation"
          className="absolute inset-y-0 left-0 flex w-[85vw] max-w-xs touch-pan-y flex-col border-r bg-sidebar shadow-2xl"
          style={{ x }}
          // Only leftwards: dragging right past the open position is held at 0.
          drag="x"
          dragDirectionLock
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={{ left: 1, right: 0 }}
          dragMomentum={false}
          onDragEnd={onDragEnd}
        >
          <div className="flex h-14 shrink-0 items-center justify-between border-b px-4">
            <Logo />
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation"
              className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              <X className="size-4" />
            </button>
          </div>
          {children}
        </motion.div>
      </div>
    </MotionConfig>
  );
}
