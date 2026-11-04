import * as React from "react";
import { FolderPlus, RefreshCw, SearchX, ServerCrash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Empty states: what a screen shows before there is anything in it, when a
 * search finds nothing, and when loading failed.
 *
 * `EmptyState` is the reusable part; `EmptyStates01` lays out the three
 * cases a product needs, as a reference. Each one says what happened, why,
 * and offers the one action that fixes it. An error says what failed in
 * plain words and never blames the reader.
 *
 * Written against the block contract only, so it takes the look of
 * whichever design system scopes it.
 */

export type EmptyStateProps = Omit<React.ComponentProps<"div">, "title"> & {
  icon: React.ReactNode;
  title: string;
  description: string;
  /** One primary action, and optionally a quieter second one. */
  actions?: React.ReactNode;
  /** "panel" draws its own surface; "bare" sits inside a card you already have. */
  variant?: "panel" | "bare";
  /** Announce the state to screen readers when it replaces content. */
  live?: boolean;
};

export function EmptyState({
  icon,
  title,
  description,
  actions,
  variant = "panel",
  live,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div
      role={live ? "status" : undefined}
      className={cn(
        "flex flex-col items-center justify-center gap-4 px-6 py-12 text-center",
        variant === "panel" && "ds-tile",
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className="ds-well flex size-11 items-center justify-center [&_svg]:size-5">
        {icon}
      </span>
      <div className="flex max-w-sm flex-col gap-1.5">
        <h3 className="ds-text font-semibold text-foreground">{title}</h3>
        <p className="ds-small text-muted-foreground">{description}</p>
      </div>
      {actions && <div className="flex flex-wrap items-center justify-center gap-2">{actions}</div>}
    </div>
  );
}

export function EmptyStates01({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("@container/empty w-full", className)} {...props}>
      <div className="grid gap-4 @3xl/empty:grid-cols-3">
        <EmptyState
          icon={<FolderPlus />}
          title="No projects yet"
          description="Projects hold your invoices, customers and reports. Start with one; you can import the rest later."
          actions={
            <>
              <Button size="sm">New project</Button>
              <Button size="sm" variant="ghost" asChild>
                <a href="#">Import CSV</a>
              </Button>
            </>
          }
        />
        <EmptyState
          icon={<SearchX />}
          title="Nothing matches “harbour”"
          description="Check the spelling, or search every workspace instead of just this one."
          live
          actions={
            <Button size="sm" variant="outline">
              Clear search
            </Button>
          }
        />
        <EmptyState
          icon={<ServerCrash />}
          title="Invoices did not load"
          description="Our server took too long to answer. Nothing was lost; trying again usually works."
          live
          actions={
            <Button size="sm" variant="outline">
              <RefreshCw />
              Try again
            </Button>
          }
        />
      </div>
    </div>
  );
}
