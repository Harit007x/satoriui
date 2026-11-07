"use client";

import { useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

const noop = () => () => {};

/**
 * Theme for a preview surface with its own light/dark switch.
 *
 * It follows the site theme until the visitor flips it. Changing the site
 * theme afterwards drops the override, so the preview follows the site again.
 *
 * Put `className` (always "light" or "dark" once mounted) on the wrapper.
 * An explicit class matters: only removing "dark" would not undo a dark page,
 * while a nested `.light` resets the tokens and the `dark:` variant.
 */
export function usePreviewTheme() {
  const { resolvedTheme } = useTheme();
  // Undefined until hydration, so server and first client render agree.
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const siteTheme = mounted ? (resolvedTheme === "dark" ? "dark" : "light") : undefined;

  const [override, setOverride] = useState<"light" | "dark" | null>(null);
  const [lastSiteTheme, setLastSiteTheme] = useState(siteTheme);
  if (siteTheme !== lastSiteTheme) {
    setLastSiteTheme(siteTheme);
    setOverride(null);
  }

  const theme = override ?? siteTheme;
  const dark = theme === "dark";
  return {
    className: theme,
    dark,
    overridden: override !== null,
    toggle: () => setOverride(dark ? "light" : "dark"),
  };
}
