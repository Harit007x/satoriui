import * as React from "react";
import type { LucideIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

/**
 * The frame every application block sits in: a sidebar, a top bar and a
 * content panel.
 *
 * It renders in whichever Satori UI design system scopes it. The structure
 * is fixed; the look comes from the block contract (ds-shell, ds-nav-item …),
 * so Cueit draws translucent chrome on its canvas while Skita insets a ringed
 * white panel on a zinc one, from the same markup.
 *
 * The sidebar narrows to an icon rail rather than disappearing when its
 * container is narrow. It uses container queries, so it responds to the box
 * it is placed in, not to the window.
 */

export type AppShellNavItem = {
  label: string;
  icon: LucideIcon;
  href: string;
  /** Marks the row with aria-current="page". */
  current?: boolean;
  /** A small count after the label, such as unread items. */
  count?: number;
};

export type AppShellProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** Product name beside the mark. */
  brand: string;
  /** One or two characters in the mark. Defaults to the brand's first letter. */
  mark?: string;
  nav: AppShellNavItem[];
  /** A second, labelled list under the main nav (projects, teams …). */
  secondary?: { label: string; items: AppShellNavItem[] };
  user?: { name: string; detail?: string; initials: string };
  /** Content for the top bar: search, breadcrumbs, a notifications button. */
  topbar?: React.ReactNode;
};

export function AppShell({
  brand,
  mark,
  nav,
  secondary,
  user,
  topbar,
  className,
  children,
  ...props
}: AppShellProps) {
  return (
    <div className={cn("@container/shell w-full", className)} {...props}>
      <div className="ds-shell flex min-h-[560px] w-full overflow-hidden">
        <aside className="ds-shell-sidebar flex w-14 shrink-0 flex-col items-center gap-5 px-2 py-3 @4xl/shell:w-56 @4xl/shell:items-stretch @4xl/shell:px-3">
          <div className="flex items-center gap-2.5 @4xl/shell:px-2">
            <span
              aria-hidden="true"
              className="ds-mark flex size-7 shrink-0 items-center justify-center text-xs"
            >
              {mark ?? brand.charAt(0)}
            </span>
            <span className="ds-text hidden truncate font-semibold @4xl/shell:inline">{brand}</span>
          </div>

          <nav aria-label="Main" className="flex flex-col gap-0.5">
            {nav.map((item) => (
              <ShellLink key={item.label} item={item} />
            ))}
          </nav>

          {secondary && (
            <nav aria-label={secondary.label} className="hidden flex-col gap-0.5 @4xl/shell:flex">
              <p className="ds-label px-2.5 pb-1">{secondary.label}</p>
              {secondary.items.map((item) => (
                <ShellLink key={item.label} item={item} />
              ))}
            </nav>
          )}

          {user && (
            <div className="mt-auto flex items-center gap-2.5 @4xl/shell:px-2 @4xl/shell:py-1">
              <Avatar className="size-7">
                <AvatarFallback>{user.initials}</AvatarFallback>
              </Avatar>
              <div className="hidden min-w-0 @4xl/shell:block">
                <p className="ds-small truncate font-medium">{user.name}</p>
                {user.detail && <p className="ds-meta truncate">{user.detail}</p>}
              </div>
            </div>
          )}
        </aside>

        <div className="ds-shell-panel @container/main flex min-w-0 flex-1 flex-col">
          {topbar && (
            <div className="ds-shell-topbar flex h-12 shrink-0 items-center justify-between gap-3 px-4">
              {topbar}
            </div>
          )}
          <main className="min-w-0 flex-1 p-5 @3xl/main:p-6">{children}</main>
        </div>
      </div>
    </div>
  );
}

function ShellLink({ item }: { item: AppShellNavItem }) {
  const Icon = item.icon;
  return (
    <a
      href={item.href}
      title={item.label}
      aria-current={item.current ? "page" : undefined}
      className="ds-nav-item flex h-8 w-8 items-center justify-center gap-2.5 @4xl/shell:w-auto @4xl/shell:justify-start @4xl/shell:px-2.5"
    >
      <Icon className="size-4 shrink-0" aria-hidden="true" />
      <span className="hidden truncate @4xl/shell:inline">{item.label}</span>
      {item.count !== undefined && (
        <span className="ds-meta ml-auto hidden @4xl/shell:inline">{item.count}</span>
      )}
    </a>
  );
}

/** Every screen opens with a title, a subtitle and its actions on one row. */
export function PageTitle({
  title,
  subtitle,
  actions,
  className,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3", className)}>
      <div className="min-w-0">
        <h1 className="ds-title text-foreground">{title}</h1>
        {subtitle && <p className="ds-subtitle mt-1 max-w-[68ch]">{subtitle}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}
