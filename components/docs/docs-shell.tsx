"use client";

import { ReactNode, useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { SiteTransition } from "@/components/site-transition";
import { SideNavItem, SideNavbar } from "@/utils/types";
import { TopBar } from "./top-bar";
import { SidebarNav } from "./sidebar-nav";
import { CommandPalette } from "./command-palette";
import { MobileDrawer } from "./mobile-drawer";

type DocsShellProps = {
  gettingStarted: SideNavItem[];
  designSystems?: SideNavItem[];
  groups: SideNavbar[];
  children: ReactNode;
};

export function DocsShell({ gettingStarted, designSystems, groups, children }: DocsShellProps) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Close the mobile drawer after navigating (derived from the pathname change).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setDrawerOpen(false);
  }

  // Ctrl/Cmd + K opens search.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Lock scroll while the drawer is open.
  useEffect(() => {
    if (!drawerOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [drawerOpen]);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  return (
    // Coming from (or going to) the home page, the whole shell rises in (or
    // sinks out) as one piece. See SiteTransition.
    <SiteTransition>
      {/* From lg up the shell fills the screen and never scrolls: the sidebar, the
          content column and the rail each scroll on their own, so the content's
          scrollbar sits beside the content instead of down the whole window.
          Below lg the window scrolls as usual, which suits touch screens better. */}
      <div className="min-h-screen bg-background lg:h-screen lg:overflow-hidden">
        <TopBar
          onOpenMenu={() => setDrawerOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          searchOpen={searchOpen}
        />

        <div className="flex">
          {/* Desktop sidebar: the nav scrolls, the footer stays pinned. */}
          <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-72 shrink-0 flex-col border-r lg:flex xl:w-80">
            {/* layoutScroll lets the nav's sliding highlights measure correctly while scrolled. */}
            <motion.div layoutScroll className="thin-scrollbar min-h-0 flex-1 overflow-y-auto px-5 py-6">
              <SidebarNav gettingStarted={gettingStarted} designSystems={designSystems} groups={groups} />
            </motion.div>
            <SidebarFooter />
          </aside>

          {/* Mobile drawer: springs in, swipe left to close. */}
          <MobileDrawer open={drawerOpen} onClose={closeDrawer}>
            <motion.div layoutScroll className="thin-scrollbar flex-1 overflow-y-auto px-3 py-5">
              <SidebarNav
                gettingStarted={gettingStarted}
                designSystems={designSystems}
                groups={groups}
                onNavigate={closeDrawer}
              />
            </motion.div>
            <SidebarFooter onNavigate={closeDrawer} />
          </MobileDrawer>

          {/* The page row: DocsPage puts its content column and rail straight in here. */}
          <main className="flex min-h-[calc(100vh-3.5rem)] min-w-0 flex-1 lg:h-[calc(100vh-3.5rem)]">
            {children}
          </main>
        </div>

        <CommandPalette
          open={searchOpen}
          onOpenChange={setSearchOpen}
          gettingStarted={gettingStarted}
          designSystems={designSystems}
          groups={groups}
        />
      </div>
    </SiteTransition>
  );
}

/** Licence note and two quick links, pinned under the sidebar nav. */
function SidebarFooter({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="space-y-4 border-t px-5 py-5">
      <p className="text-[12.5px] leading-relaxed text-muted-foreground">
        Free for personal and commercial use. No attribution required.{" "}
        <span className="text-foreground underline underline-offset-2">MIT</span>.
      </p>
      <div className="grid grid-cols-2 gap-2">
        <Link
          href="/changelog"
          onClick={onNavigate}
          className="inline-flex h-8 items-center justify-center gap-1 rounded-md border bg-background text-[12.5px] font-medium text-foreground transition-colors hover:bg-accent"
        >
          Changelog
          <ChevronRight className="size-3.5" />
        </Link>
        <Link
          href="/components/mcp"
          onClick={onNavigate}
          className="inline-flex h-8 items-center justify-center gap-1.5 rounded-md bg-foreground text-[12.5px] font-medium text-background transition-opacity hover:opacity-90"
        >
          <Sparkles className="size-3.5" />
          MCP server
        </Link>
      </div>
      <p className="text-[12px] text-muted-foreground/70">© {new Date().getFullYear()} Satori UI</p>
    </div>
  );
}
