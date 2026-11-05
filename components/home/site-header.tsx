"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { Icons } from "@/components/icons";
import { ThemeToggle } from "@/components/docs/theme-toggle";
import { GITHUB_URL } from "@/utils/constants";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/components", label: "Components" },
  { href: "/design-systems", label: "Design systems" },
  { href: "/components/mcp", label: "MCP" },
  { href: "/saas", label: "Example" },
];

const EASE = [0.2, 0, 0.2, 1] as const;

/**
 * At the top of the page: an ordinary full-width header in light frosted
 * glass, so the hero shows through. Once the page scrolls it shrinks into a
 * notch hanging from the top edge: flush at the top, rounded at the bottom,
 * a little denser. Width, corners, outline and fill all animate together.
 * On phones the links move into a small menu panel.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The phone menu closes on Escape, on a click outside it, and when the
  // screen grows past the breakpoint where the inline links come back.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && setMenuOpen(false);
    const onPointer = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node))
        setMenuOpen(false);
    };
    const wide = window.matchMedia("(min-width: 768px)");
    const onWide = () => wide.matches && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      wide.removeEventListener("change", onWide);
    };
  }, [menuOpen]);

  const notch = scrolled || menuOpen;

  return (
    <header className="pointer-events-none sticky top-0 z-50 h-16">
      <div ref={menuRef} className="relative h-full">
        <div
          className={cn(
            "pointer-events-auto relative mx-auto border-x border-b backdrop-saturate-150 transition-[max-width,height,border-radius,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.2,0,0.2,1)]",
            notch
              ? "h-[58px] max-w-[min(880px,calc(100%-1rem))] rounded-b-[22px] border-transparent bg-background/55 shadow-[0_14px_40px_-18px_rgba(0,0,0,0.35)] backdrop-blur-md dark:shadow-[0_14px_40px_-14px_rgba(0,0,0,0.9)]"
              : "h-16 max-w-full rounded-b-none border-x-transparent border-b-foreground/[0.07] bg-background/30 backdrop-blur-[3px]",
          )}
        >
          {/* The notch's outline, faded in from the top edge so its sides
              don't run as hard vertical lines up to the screen edge. */}
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute -inset-x-px -bottom-px top-0 rounded-b-[22px] border border-t-0 border-foreground/12 transition-opacity duration-500",
              notch ? "opacity-100" : "opacity-0",
            )}
            style={{
              maskImage: "linear-gradient(to bottom, transparent, black 75%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent, black 75%)",
            }}
          />
          <div
            className={cn(
              "mx-auto flex h-full max-w-6xl items-center gap-2 transition-[padding] duration-500",
              notch ? "pl-4 pr-2 sm:pl-5" : "px-4 sm:px-6",
            )}
          >
            <Logo />

            <nav
              aria-label="Main"
              className="mx-auto hidden items-center text-sm md:flex"
              onMouseLeave={() => setHovered(null)}
            >
              {LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setHovered(link.href)}
                  onFocus={() => setHovered(link.href)}
                  onBlur={() => setHovered(null)}
                  className="relative isolate rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none"
                >
                  {hovered === link.href && (
                    <motion.span
                      layoutId="site-header-hover"
                      aria-hidden
                      className="absolute inset-0 -z-10 rounded-full bg-foreground/[0.06] dark:bg-foreground/[0.09]"
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 40,
                      }}
                    />
                  )}
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="ml-auto flex items-center gap-0.5 md:ml-0">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub repository"
                className="hidden size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground sm:inline-flex"
              >
                <Icons.github className="size-4" />
              </a>
              <ThemeToggle />
              <Link
                href="/components"
                className="group ml-1.5 hidden h-9 items-center gap-1.5 rounded-full bg-foreground pl-4 pr-3.5 text-[13px] font-medium text-background transition-colors hover:bg-foreground/85 sm:inline-flex"
              >
                Browse library
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-controls="site-menu"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className="ml-0.5 inline-flex size-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-foreground/[0.06] md:hidden"
              >
                {menuOpen ? (
                  <X className="size-4" />
                ) : (
                  <Menu className="size-4" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Phone menu: a small floating panel under the pill. */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="site-menu"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="pointer-events-auto absolute inset-x-3 top-[4.5rem] origin-top rounded-2xl border border-foreground/10 bg-background/85 p-2 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.3)] backdrop-blur-xl backdrop-saturate-150 sm:inset-x-7 md:hidden"
            >
              <nav aria-label="Main" className="flex flex-col">
                {LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex h-11 items-center justify-between rounded-xl px-3 text-[15px] text-foreground transition-colors hover:bg-foreground/[0.05]"
                  >
                    {link.label}
                    <ArrowRight className="size-4 text-muted-foreground" />
                  </Link>
                ))}
              </nav>
              <div className="mt-2 flex items-center gap-2 border-t pt-2">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-full border text-sm font-medium text-foreground transition-colors hover:bg-foreground/[0.05]"
                >
                  <Icons.github className="size-4" />
                  GitHub
                </a>
                <Link
                  href="/components"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-foreground text-sm font-medium text-background transition-colors hover:bg-foreground/85"
                >
                  Browse library
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
