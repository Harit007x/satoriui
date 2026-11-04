import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The home page hangs off one centred column with dashed rails on both
 * sides. Sections stack inside it, separated by dashed rules that carry a
 * small cross where they meet the rails.
 */
export function Section({
  id,
  children,
  className,
  rule = true,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  /** Draw the dashed rule (with crosses) along the top edge. */
  rule?: boolean;
}) {
  return (
    <section id={id} className="relative scroll-mt-20">
      <div
        className={cn(
          "relative mx-auto max-w-6xl border-x border-dashed border-foreground/12",
          rule && "border-t",
          className,
        )}
      >
        {rule && (
          <>
            <Cross className="-left-[5px] -top-[5px]" />
            <Cross className="-right-[5px] -top-[5px]" />
          </>
        )}
        {children}
      </div>
    </section>
  );
}

function Cross({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 9 9"
      className={cn("absolute z-10 size-[9px] text-foreground/35", className)}
    >
      <path d="M4.5 0v9M0 4.5h9" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

/** Title with a muted continuation, the way the rest of the docs set heads. */
export function SectionHeading({
  eyebrow,
  title,
  muted,
  description,
  action,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  muted?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 px-5 pt-16 pb-10 sm:px-10 md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className="max-w-2xl space-y-4">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="text-3xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-4xl">
          {title}
          {muted && <span className="text-muted-foreground"> {muted}</span>}
        </h2>
        {description && (
          <p className="max-w-xl text-[15px] leading-relaxed text-muted-foreground">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}
