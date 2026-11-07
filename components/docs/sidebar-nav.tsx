"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGroup, MotionConfig, motion, type Transition } from "motion/react";
import { cn } from "@/lib/utils";
import { SideNavItem, SideNavbar } from "@/utils/types";

type SidebarNavProps = {
  gettingStarted: SideNavItem[];
  designSystems?: SideNavItem[];
  groups: SideNavbar[];
  onNavigate?: () => void;
};

/* Quick to arrive, no wobble: the highlight should feel attached to the pointer. */
const SLIDE: Transition = { type: "spring", stiffness: 700, damping: 45, mass: 0.5 };
const FADE: Transition = { duration: 0.14, ease: "easeOut" };

type HoverState = {
  /** The item the pointer (or keyboard focus) is on. Kept after leaving so the highlight fades in place. */
  path: string | null;
  visible: boolean;
  /** Bumped each time the pointer re-enters the nav, so the highlight appears where
      it lands instead of sliding over from wherever it was last. */
  session: number;
};

type ItemProps = {
  item: SideNavItem;
  active: boolean;
  hover: HoverState;
  onHover: (path: string) => void;
  onNavigate?: () => void;
};

function NavLink({ item, active, hover, onHover, onNavigate }: ItemProps) {
  const hovered = hover.path === item.path;
  return (
    <Link
      href={item.path}
      onClick={onNavigate}
      onPointerEnter={() => onHover(item.path)}
      onFocus={() => onHover(item.path)}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative flex h-7 items-center gap-2 rounded-[5px] px-2.5 text-[13px] outline-none",
        // Clicking moves nothing: no press scale, and the label keeps one weight,
        // so becoming the current page only changes colour and the chip behind it.
        "transition-colors duration-150 ease-out",
        "focus-visible:ring-2 focus-visible:ring-ring/60",
        active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
      )}
    >
      {/* Hover highlight: one element per nav, handed from item to item. */}
      {hovered && (
        <motion.span
          aria-hidden
          layoutId={`nav-hover-${hover.session}`}
          className="absolute inset-0 rounded-[5px] bg-accent"
          initial={{ opacity: 0 }}
          animate={{ opacity: hover.visible ? 1 : 0 }}
          transition={{ layout: SLIDE, opacity: FADE }}
        />
      )}

      {/* Current page: a chip tinted with the brand colour that glides to the
          new item on navigation, plus a tick riding the group's guide line.
          The fill is mixed into the background rather than translucent, so the
          hover highlight underneath never muddies it. */}
      {active && (
        <>
          <motion.span
            aria-hidden
            layoutId="nav-active"
            className={cn(
              "absolute inset-0 rounded-[5px]",
              "bg-[color-mix(in_oklch,var(--primary)_9%,var(--background))]",
              "shadow-[inset_0_0_0_1px_color-mix(in_oklch,var(--primary)_22%,transparent),0_1px_2px_-1px_color-mix(in_oklch,var(--primary)_35%,transparent)]",
              "dark:bg-[color-mix(in_oklch,var(--primary)_16%,var(--background))]",
              "dark:shadow-[inset_0_0_0_1px_color-mix(in_oklch,var(--primary)_30%,transparent),inset_0_1px_0_oklch(1_0_0/0.06)]",
            )}
            transition={SLIDE}
          />
          <motion.span
            aria-hidden
            layoutId="nav-active-tick"
            className="absolute inset-y-1 left-[-11.5px] w-0.5 rounded-full bg-primary dark:shadow-[0_0_8px_color-mix(in_oklch,var(--primary)_70%,transparent)]"
            transition={SLIDE}
          />
        </>
      )}

      <span className="relative truncate">{item.title}</span>
      {item.badge && <NavBadge badge={item.badge} className="relative" />}
    </Link>
  );
}

function NavBadge({ badge, className }: { badge: string; className?: string }) {
  return (
    <span
      className={cn(
        "rounded px-1.5 py-px font-mono text-[9.5px] font-semibold uppercase tracking-wider",
        badge === "new" ? "bg-primary text-primary-foreground" : "bg-orange/15 text-orange",
        className,
      )}
    >
      {badge}
    </span>
  );
}

/** A titled list with a hairline guide down its left edge. */
function NavGroup({
  order,
  title,
  badge,
  items,
  isActive,
  hover,
  onHover,
  onNavigate,
}: {
  title: string;
  badge?: string;
  items: SideNavItem[];
  isActive: (path: string) => boolean;
  hover: HoverState;
  onHover: (path: string) => void;
  onNavigate?: () => void;
  /** Position in the nav, for the drawer's one-after-another entrance. */
  order: number;
}) {
  const containsActive = items.some((i) => isActive(i.path));
  return (
    <div data-nav-stagger style={{ "--i": order } as CSSProperties}>
      <div className="mb-1.5 flex items-center gap-2">
        <span
          className={cn(
            "text-[14px] transition-colors duration-200",
            containsActive ? "text-foreground" : "text-foreground/85",
          )}
        >
          {title}
        </span>
        {badge && <NavBadge badge={badge} />}
      </div>
      <div
        className={cn(
          "ml-0.5 flex flex-col gap-px border-l pl-2.5 transition-colors duration-200",
          containsActive && "border-foreground/20",
        )}
      >
        {items.map((item) => (
          <NavLink
            key={item.path}
            item={item}
            active={isActive(item.path)}
            hover={hover}
            onHover={onHover}
            onNavigate={onNavigate}
          />
        ))}
      </div>
    </div>
  );
}

export function SidebarNav({ gettingStarted, designSystems, groups, onNavigate }: SidebarNavProps) {
  const pathname = usePathname();
  // The desktop sidebar and the mobile drawer both render this nav; scope the
  // shared-layout ids to each so their highlights never fly between them.
  const groupId = useId();
  const navRef = useRef<HTMLElement>(null);
  const [hover, setHover] = useState<HoverState>({ path: null, visible: false, session: 0 });

  // Section roots (/components, /design-systems) match exactly; pages also match their children.
  const isActive = (path: string) =>
    pathname === path || (path.split("/").length > 2 && pathname.startsWith(path + "/"));

  const onHover = (path: string) =>
    setHover((h) => ({ path, visible: true, session: h.visible ? h.session : h.session + 1 }));
  const onLeave = () => setHover((h) => ({ ...h, visible: false }));

  // Keep the current page in view, e.g. after arriving from search or the pager.
  // Scrolls only the sidebar, never the page.
  useEffect(() => {
    const scroller = navRef.current?.parentElement;
    const el = navRef.current?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!scroller || !el) return;
    const box = scroller.getBoundingClientRect();
    const item = el.getBoundingClientRect();
    const margin = 48;
    if (item.top < box.top + margin) scroller.scrollTop -= box.top + margin - item.top;
    else if (item.bottom > box.bottom - margin) scroller.scrollTop += item.bottom - (box.bottom - margin);
  }, [pathname]);

  const shared = { isActive, hover, onHover, onNavigate };

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup id={groupId}>
        <nav
          ref={navRef}
          aria-label="Documentation"
          onPointerLeave={onLeave}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) onLeave();
          }}
          className="flex flex-col gap-7 text-sm"
        >
          <NavGroup order={0} title="Getting started" items={gettingStarted} {...shared} />

          {designSystems && designSystems.length > 0 && (
            <NavGroup order={1} title="Design systems" items={designSystems} {...shared} />
          )}

          <div className="flex flex-col gap-7">
            <p data-nav-stagger style={{ "--i": 2 } as CSSProperties} className="eyebrow -mb-3">
              Components
            </p>
            {groups.map((group, index) => (
              <NavGroup
                order={3 + index}
                key={group.title}
                title={group.title}
                badge={group.items.some((i) => i.badge === "new") ? "new" : undefined}
                items={group.items}
                {...shared}
              />
            ))}
          </div>
        </nav>
      </LayoutGroup>
    </MotionConfig>
  );
}
