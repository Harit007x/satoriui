import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { PageEnter } from "./page-enter";
import { DOCS_SCROLL_ID } from "./docs-scroll";

type DocsPageProps = {
  children: ReactNode;
  /** The right rail, usually a <DocsRail>. Hidden below xl. */
  rail?: ReactNode;
  /** Wider content column for pages that show large previews (blocks, generator). */
  width?: "default" | "wide" | "full";
  as?: "article" | "div";
  className?: string;
};

/**
 * The middle column of a docs page: the content sits centred in the space
 * between the left sidebar and the right rail, at a comfortable reading width.
 *
 * Returns the column and the rail side by side (the shell's <main> is the
 * flex row), each its own transition region. Nothing may wrap them, or the
 * page transition stops playing; see PageEnter.
 */
export function DocsPage({ children, rail, width = "default", as: Tag = "div", className }: DocsPageProps) {
  return (
    <>
      {/* From lg up this column is the page's scroll area (see DocsShell).
          After a client-side navigation Next.js moves focus to the new page
          for screen readers, and a scrollable box can take focus, so the
          browser would draw its focus ring around the whole column (after a
          search, where the last input was the keyboard). The focus move
          stays; only the ring is hidden. */}
      <PageEnter
        id={DOCS_SCROLL_ID}
        className="thin-scrollbar min-w-0 flex-1 px-5 py-10 outline-none sm:px-8 lg:h-[calc(100vh-3.5rem)] lg:overflow-y-auto lg:px-12 lg:py-12"
      >
        <Tag
          className={cn(
            "mx-auto w-full",
            width === "default" && "max-w-3xl 2xl:max-w-4xl",
            width === "wide" && "max-w-6xl",
            width === "full" && "max-w-[96rem]",
            className,
          )}
        >
          {children}
        </Tag>
      </PageEnter>
      {rail}
    </>
  );
}

/**
 * The right rail: full height beside the content, with its own scroll for
 * the top part and an optional footer (a promo card) pinned to the bottom.
 */
export function DocsRail({ children, footer }: { children?: ReactNode; footer?: ReactNode }) {
  return (
    <PageEnter
      variant="fade"
      as="aside"
      className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-72 shrink-0 flex-col border-l xl:flex 2xl:w-80"
    >
      <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto px-6 py-10">{children}</div>
      {footer && <div className="border-t p-5">{footer}</div>}
    </PageEnter>
  );
}
