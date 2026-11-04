import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Apple's inset grouped list.
 *
 * A titled group of rows on one rounded surface, with hairlines *between*
 * rows only, never above the first or below the last: the detail that
 * separates this from a stack of bordered divs. The heading sits outside the
 * surface in uppercase mono, because it labels the group rather than living
 * in it.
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
      {title && <h3 className="mono-label px-4 text-tertiary">{title}</h3>}
      {/* `grow`, not `flex-1`: it fills a stretched grid row, so two groups
          side by side share a bottom edge, but keeps its content height in an
          auto-height column, where `flex-basis: 0` would collapse it. */}
      <div className="grow overflow-hidden rounded-card squircle border border-separator bg-surface shadow-(--ds-elev-sm)">
        {children}
      </div>
      {footnote && <p className="px-4 text-footnote text-muted-foreground">{footnote}</p>}
    </section>
  );
}

/**
 * One row: leading media, stacked text, trailing value or control.
 *
 * 13px rows rather than Apple's 18px. Density here is balanced, not fully
 * airy: a settings screen still has to be scannable in one screenful.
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
   * pulls 44px left of their neighbours' and the group gets a ragged edge.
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
        // The separator lives on the row and is suppressed on the last one,
        // so a group never ends on a stray hairline.
        "flex items-center gap-3 border-b border-separator px-4 py-3 last:border-b-0",
        className,
      )}
      {...props}
    >
      {leading ? (
        <span className="flex size-8 shrink-0 items-center justify-center rounded-control squircle bg-action-tint text-action [&_svg]:size-[18px]">
          {leading}
        </span>
      ) : inset ? (
        <span aria-hidden="true" className="size-8 shrink-0" />
      ) : null}
      <div className="min-w-0 flex-1">
        <div className="text-callout font-medium text-foreground">{title}</div>
        {description && <div className="mt-0.5 text-subhead text-muted-foreground">{description}</div>}
        {children}
      </div>
      {trailing && <div className="shrink-0">{trailing}</div>}
    </div>
  );
}
