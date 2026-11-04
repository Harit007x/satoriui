"use client";

import Link from "next/link";
import { Menu, Search } from "lucide-react";
import { Logo } from "@/components/logo";
import { Icons } from "@/components/icons";
import { GITHUB_URL } from "@/utils/constants";
import { ThemeToggle } from "./theme-toggle";

type TopBarProps = {
  onOpenMenu: () => void;
  onOpenSearch: () => void;
};

export function TopBar({ onOpenMenu, onOpenSearch }: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 h-14 border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-full max-w-[1600px] items-center gap-3 px-4 lg:px-6">
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Open navigation"
          className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground lg:hidden"
        >
          <Menu className="size-4" />
        </button>

        <Logo />

        <nav className="ml-6 hidden items-center gap-5 text-sm text-muted-foreground md:flex">
          <Link href="/components" className="transition-colors hover:text-foreground">
            Components
          </Link>
          <Link href="/design-systems" className="transition-colors hover:text-foreground">
            Design systems
          </Link>
          <Link href="/components/mcp" className="transition-colors hover:text-foreground">
            MCP
          </Link>
          <Link href="/saas" className="transition-colors hover:text-foreground">
            Example
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenSearch}
            className="group hidden h-8 w-64 items-center gap-2 rounded-md border bg-muted/40 px-2.5 text-sm text-muted-foreground transition-colors hover:border-foreground/20 hover:bg-muted md:flex"
          >
            <Search className="size-3.5" />
            <span className="flex-1 text-left text-[13px]">Search components…</span>
            <kbd className="pointer-events-none hidden rounded border bg-background px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground sm:inline-block">
              Ctrl K
            </kbd>
          </button>
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search"
            className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground md:hidden"
          >
            <Search className="size-4" />
          </button>

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub repository"
            className="inline-flex h-8 items-center gap-2 rounded-md px-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <Icons.github className="size-4" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
