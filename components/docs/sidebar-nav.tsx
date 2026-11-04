"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { SideNavItem, SideNavbar } from "@/utils/types";

type SidebarNavProps = {
  gettingStarted: SideNavItem[];
  designSystems?: SideNavItem[];
  groups: SideNavbar[];
  onNavigate?: () => void;
};

function NavLink({
  item,
  active,
  onNavigate,
}: {
  item: SideNavItem;
  active: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={item.path}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative flex h-8 items-center gap-2 rounded-md pl-3 pr-2 text-[13.5px] transition-colors",
        active
          ? "bg-primary/10 font-medium text-foreground"
          : "text-muted-foreground hover:bg-accent hover:text-foreground",
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-primary transition-opacity",
          active ? "opacity-100" : "opacity-0",
        )}
      />
      <span className="truncate">{item.title}</span>
      {item.badge && (
        <span
          className={cn(
            "ml-auto rounded px-1.5 py-px font-mono text-[9.5px] font-semibold uppercase tracking-wider",
            item.badge === "new"
              ? "bg-green/15 text-green"
              : "bg-orange/15 text-orange",
          )}
        >
          {item.badge}
        </span>
      )}
    </Link>
  );
}

export function SidebarNav({ gettingStarted, designSystems, groups, onNavigate }: SidebarNavProps) {
  const pathname = usePathname();
  // Section roots (/components, /design-systems) match exactly; pages also match their children.
  const isActive = (path: string) =>
    pathname === path || (path.split("/").length > 2 && pathname.startsWith(path + "/"));

  return (
    <nav aria-label="Documentation" className="flex flex-col gap-7 text-sm">
      <div>
        <p className="eyebrow mb-2 px-3">Getting started</p>
        <div className="flex flex-col gap-0.5">
          {gettingStarted.map((item) => (
            <NavLink
              key={item.path}
              item={item}
              active={isActive(item.path)}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>

      {designSystems && designSystems.length > 0 && (
        <div>
          <p className="eyebrow mb-2 px-3">Design systems</p>
          <div className="flex flex-col gap-0.5">
            {designSystems.map((item) => (
              <NavLink
                key={item.path}
                item={item}
                active={isActive(item.path)}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      )}

      <div>
        <p className="eyebrow mb-2 px-3">Components</p>
        <div className="flex flex-col gap-5">
          {groups.map((group) => (
            <div key={group.title}>
              <div className="mb-1 flex items-center justify-between px-3">
                <span className="text-[13px] font-medium text-foreground">{group.title}</span>
                <span className="font-mono text-[11px] text-muted-foreground/70">
                  {group.items.length}
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                {group.items.map((item) => (
                  <NavLink
                    key={item.path}
                    item={item}
                    active={isActive(item.path)}
                    onNavigate={onNavigate}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}
