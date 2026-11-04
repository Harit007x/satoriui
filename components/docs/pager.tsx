import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { FlatNavItem } from "@/utils/constants";

export function Pager({ prev, next }: { prev: FlatNavItem | null; next: FlatNavItem | null }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {prev ? (
        <PagerLink item={prev} direction="prev" />
      ) : (
        <span aria-hidden className="hidden sm:block" />
      )}
      {next && <PagerLink item={next} direction="next" />}
    </div>
  );
}

function PagerLink({ item, direction }: { item: FlatNavItem; direction: "prev" | "next" }) {
  const isNext = direction === "next";
  return (
    <Link
      href={item.path}
      className={cn(
        "group flex items-center gap-3 rounded-xl border bg-card p-4 transition-colors hover:border-foreground/20 hover:bg-accent/40",
        isNext ? "flex-row-reverse text-right" : "",
      )}
    >
      <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border text-muted-foreground transition-colors group-hover:border-foreground/30 group-hover:text-foreground">
        {isNext ? <ArrowRight className="size-4" /> : <ArrowLeft className="size-4" />}
      </span>
      <span className="min-w-0">
        <span className="eyebrow block">{isNext ? "Next" : "Previous"}</span>
        <span className="block truncate text-sm font-medium text-foreground">{item.title}</span>
        <span className="block text-xs text-muted-foreground">{item.group}</span>
      </span>
    </Link>
  );
}
