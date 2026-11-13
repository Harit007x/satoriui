import { flushSync } from "react-dom";

type Theme = "light" | "dark";
type SetTheme = (theme: string) => void;

/** How long the new theme takes to spread across the page. */
const REVEAL_MS = 560;

/**
 * Applies the theme class straight away (next-themes would otherwise apply
 * it in an effect, after the View Transition has already taken its "after"
 * snapshot) and tells next-themes, so it saves the choice.
 *
 * CSS transitions are switched off for the swap. Otherwise every
 * transition-colors element (hundreds on a page) animates to its new colour
 * at its own pace, which reads as the whole page re-rendering.
 */
function applyTheme(next: Theme, setTheme: SetTheme) {
  const root = document.documentElement;
  const freeze = document.createElement("style");
  freeze.textContent = "*,*::before,*::after{transition:none!important}";
  document.head.appendChild(freeze);

  root.classList.remove("light", "dark");
  root.classList.add(next);
  root.style.colorScheme = next;
  flushSync(() => setTheme(next));

  // Force a style pass with transitions off, then turn them back on.
  void window.getComputedStyle(document.body).opacity;
  requestAnimationFrame(() => freeze.remove());
}

/**
 * Switches to `next`. Where View Transitions are available (and motion is
 * allowed) the new theme grows in a circle from `origin` until it covers
 * the farthest corner of the window.
 */
export function switchTheme(next: Theme, setTheme: SetTheme, origin: { x: number; y: number }) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduce) {
    applyTheme(next, setTheme);
    return;
  }

  const { x, y } = origin;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

  const root = document.documentElement;
  // Switches off the page-transition rules for the root snapshot (globals.css)
  // while this transition runs.
  root.classList.add("theme-switching");
  const transition = document.startViewTransition(() => applyTheme(next, setTheme));
  transition.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: REVEAL_MS, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => {});
  transition.finished.finally(() => root.classList.remove("theme-switching"));
}

/** Centre of a box, as a reveal origin. */
export function centreOf(el: Element) {
  const box = el.getBoundingClientRect();
  return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
}
