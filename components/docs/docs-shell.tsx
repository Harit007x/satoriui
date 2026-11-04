"use client";

import { ReactNode, useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";
import { SideNavItem, SideNavbar } from "@/utils/types";
import { TopBar } from "./top-bar";
import { SidebarNav } from "./sidebar-nav";
import { CommandPalette } from "./command-palette";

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
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  return (
    <div className="min-h-screen bg-background">
      <TopBar onOpenMenu={() => setDrawerOpen(true)} onOpenSearch={() => setSearchOpen(true)} />

      <div className="mx-auto flex max-w-[1600px] px-4 lg:px-6">
        {/* Desktop sidebar */}
        <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-60 shrink-0 border-r lg:block xl:w-64">
          <div className="thin-scrollbar h-full overflow-y-auto py-6 pr-5">
            <SidebarNav gettingStarted={gettingStarted} designSystems={designSystems} groups={groups} />
          </div>
        </aside>

        {/* Mobile drawer */}
        <div
          className={cn(
            "fixed inset-0 z-50 lg:hidden",
            drawerOpen ? "pointer-events-auto" : "pointer-events-none",
          )}
          aria-hidden={!drawerOpen}
        >
          <div
            className={cn(
              "absolute inset-0 bg-black/50 transition-opacity duration-200",
              drawerOpen ? "opacity-100" : "opacity-0",
            )}
            onClick={closeDrawer}
          />
          <div
            className={cn(
              "absolute inset-y-0 left-0 flex w-[85vw] max-w-xs flex-col border-r bg-sidebar shadow-xl transition-transform duration-250 ease-out",
              drawerOpen ? "translate-x-0" : "-translate-x-full",
            )}
          >
            <div className="flex h-14 items-center justify-between border-b px-4">
              <Logo />
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close navigation"
                className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="thin-scrollbar flex-1 overflow-y-auto px-3 py-5">
              <SidebarNav
                gettingStarted={gettingStarted}
                designSystems={designSystems}
                groups={groups}
                onNavigate={closeDrawer}
              />
            </div>
          </div>
        </div>

        <main className="min-w-0 flex-1">{children}</main>
      </div>

      <CommandPalette
        open={searchOpen}
        onOpenChange={setSearchOpen}
        gettingStarted={gettingStarted}
        designSystems={designSystems}
        groups={groups}
      />
    </div>
  );
}
