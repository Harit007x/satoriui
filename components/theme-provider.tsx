"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import { centreOf, switchTheme } from "@/lib/switch-theme";

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider {...props}>
      <ThemeHotkey />
      {children}
    </NextThemesProvider>
  );
}

/**
 * Pressing D anywhere on the site flips between light and dark, with the
 * same reveal as the toggle: it grows from the visible toggle button, or
 * from the middle of the window when there isn't one.
 */
function ThemeHotkey() {
  const { resolvedTheme, setTheme } = useTheme();

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "d") return;
      // Leave Cmd+D, Ctrl+D and friends to the browser, and ignore key repeat.
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || e.defaultPrevented) return;
      if (isTyping(e.target)) return;

      const toggle = [...document.querySelectorAll('[aria-keyshortcuts="d"]')].find(
        (el) => el.getClientRects().length > 0,
      );
      const origin = toggle ? centreOf(toggle) : { x: window.innerWidth / 2, y: window.innerHeight / 2 };
      switchTheme(resolvedTheme === "dark" ? "light" : "dark", setTheme, origin);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [resolvedTheme, setTheme]);

  return null;
}

/** True when the key is going into a field, so typing "d" never flips the theme. */
function isTyping(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable ||
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT"
  );
}
