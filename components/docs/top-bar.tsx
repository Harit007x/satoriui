"use client";

import Link from "next/link";
import { Menu, Search } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "./theme-toggle";
import { MORPH_CLOSE, SEARCH_ICON_ID, SEARCH_SURFACE_ID } from "./command-palette";

type TopBarProps = {
  onOpenMenu: () => void;
  onOpenSearch: () => void;
  searchOpen?: boolean;
};

export function TopBar({ onOpenMenu, onOpenSearch, searchOpen = false }: TopBarProps) {
  const reduceMotion = useReducedMotion();
  // The pill only mounts when the palette closes, so this drives the morph back.
  const morphTransition = reduceMotion ? { duration: 0 } : MORPH_CLOSE;

  return (
    <header className="sticky top-0 z-40 h-14 border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70">
      <div className="grid h-full grid-cols-[1fr_auto] items-center gap-3 px-4 md:grid-cols-[1fr_minmax(0,28rem)_1fr] lg:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open navigation"
            className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground lg:hidden"
          >
            <Menu className="size-4" />
          </button>
          <Logo />
        </div>

        {/* Centred search. Its surface shares a layoutId with the command
            palette, so clicking it morphs the pill into the notch. */}
        <motion.button
          type="button"
          onClick={onOpenSearch}
          whileTap={{ scale: 0.98 }}
          className="group relative hidden h-9 w-full items-center gap-2.5 px-3 text-sm text-muted-foreground md:flex"
        >
          {!searchOpen && (
            <motion.span
              layoutId={SEARCH_SURFACE_ID}
              transition={morphTransition}
              style={{ borderRadius: 8 }}
              className="absolute inset-0 border bg-background shadow-xs transition-colors group-hover:border-foreground/20 group-hover:bg-muted/40"
            />
          )}
          <span
            className={cn(
              "relative flex flex-1 items-center gap-2.5 transition-opacity duration-150",
              searchOpen && "opacity-0",
            )}
          >
            {!searchOpen ? (
              <motion.span layoutId={SEARCH_ICON_ID} transition={morphTransition} className="flex">
                <Search className="size-4 text-primary" />
              </motion.span>
            ) : (
              <span className="size-4" />
            )}
            <span className="flex-1 text-left text-[13.5px]">Search components…</span>
            <kbd className="pointer-events-none rounded border bg-muted/50 px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
              Ctrl K
            </kbd>
          </span>
        </motion.button>

        <div className="flex items-center justify-end gap-1.5">
          <nav className="mr-2 hidden items-center gap-4 text-[13px] text-muted-foreground xl:flex">
            <Link href="/components" className="transition-colors hover:text-foreground">
              Components
            </Link>
            <Link href="/design-systems" className="transition-colors hover:text-foreground">
              Design systems
            </Link>
          </nav>
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search"
            className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground md:hidden"
          >
            <Search className="size-4" />
          </button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
