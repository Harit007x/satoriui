import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * An inset grouped list.
 *
 * A titled group of rows on one rounded surface, with lines *between* rows
 * only, never above the first or below the last: that detail is what
 * separates it from a stack of bordered divs. The heading sits outside the
 * surface, in uppercase at the 3xs step, because it labels the group rather
 * than living in it.
 *
 * Classes on elements that carry `text-2xs` / `text-3xs` are plain strings,
 * not `cn()`, so an unconfigured tailwind-merge cannot drop them.
 */
export function ListGroup({
  title,
  footnote,
  className,
  children,
  ...props
}: React.ComponentProps<"section"> & {
  title?: string;
  footnote?: string;
}) {
  return (
    <section className={cn("flex flex-col gap-2", className)} {...props}>
      {title && (
        <h3 className="px-1 text-3xs font-medium uppercase tracking-wider tabular-nums text-muted-foreground">
          {title}
        </h3>
      )}
      {/* `grow`, not `flex-1`: it fills a stretched grid row, so two groups
          side by side share a bottom edge, but keeps its own height when
          there is nothing to fill. */}
      <div className="grow overflow-hidden rounded-lg border border-border bg-card">{children}</div>
      {footnote && <p className="px-4 text-2xs text-muted-foreground">{footnote}</p>}
    </section>
  );
}

/**
 * One row: leading glyph, stacked text, trailing value or control.
 *
 * Rows are 12px tall in padding rather than Apple's 18px. Density is
 * balanced, not airy: a settings screen still has to scan in one screenful.
 */
export function ListRow({
  leading,
  inset,
  title,
  description,
  trailing,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  leading?: React.ReactNode;
  /**
   * Reserve the leading column without drawing anything in it. Set it on the
   * rows of a group where some other row has a `leading` glyph, or their text
   * starts 44px further left and the group gets a ragged edge.
   */
  inset?: boolean;
  title: React.ReactNode;
  description?: React.ReactNode;
  trailing?: React.ReactNode;
}) {
  return (
    <div
      data-slot="list-row"
      className={cn(
        // The line lives on the row and is dropped on the last one, so a
        // group never ends on a stray hairline.
        "flex items-center gap-3 border-b border-border px-4 py-3 last:border-b-0",
        className,
      )}
      {...props}
    >
      {leading ? (
        <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary-ink [&_svg]:size-4">
          {leading}
        </span>
      ) : inset ? (
        <span aria-hidden="true" className="size-8 shrink-0" />
      ) : null}
      <div className="min-w-0 flex-1">
        <div className="text-xs/relaxed font-medium text-foreground">{title}</div>
        {description && <div className="mt-0.5 text-xs text-muted-foreground">{description}</div>}
        {children}
      </div>
      {trailing && <div className="shrink-0">{trailing}</div>}
    </div>
  );
}
