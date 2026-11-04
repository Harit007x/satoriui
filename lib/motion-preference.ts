"use client";

import { useSyncExternalStore } from "react";

/**
 * The docs site's motion override for component previews.
 *
 * null follows the visitor's device setting; true or false forces reduced or
 * full motion. Kept in localStorage so the choice carries across pages, and
 * shared by every preview on the page through one store.
 */
export type MotionOverride = boolean | null;

const STORAGE_KEY = "satori:reduced-motion";
const QUERY = "(prefers-reduced-motion: reduce)";
const listeners = new Set<() => void>();

function readStored(): MotionOverride {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "reduce" ? true : value === "full" ? false : null;
  } catch {
    return null;
  }
}

let override: MotionOverride | undefined;

function getOverride(): MotionOverride {
  if (override === undefined) override = readStored();
  return override;
}

function setOverride(next: MotionOverride) {
  override = next;
  try {
    if (next === null) window.localStorage.removeItem(STORAGE_KEY);
    else window.localStorage.setItem(STORAGE_KEY, next ? "reduce" : "full");
  } catch {
    // Storage can be unavailable (private mode); the choice then lasts the visit.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", listener);
  return () => {
    listeners.delete(listener);
    query.removeEventListener("change", listener);
  };
}

/**
 * Whether previews show reduced motion, and a toggle. Turning it back to
 * match the device clears the override, so a later device change still counts.
 */
export function useMotionPreference() {
  const reduced = useSyncExternalStore(
    subscribe,
    () => getOverride() ?? window.matchMedia(QUERY).matches,
    () => false,
  );
  const forced = useSyncExternalStore(
    subscribe,
    () => getOverride() !== null,
    () => false,
  );

  const toggle = () => {
    const next = !reduced;
    setOverride(next === window.matchMedia(QUERY).matches ? null : next);
  };

  return { reduced, forced, toggle };
}
