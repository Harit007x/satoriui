"use client";

import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { CascadeLoader } from "@/components/satori-ui/skita/cascade-loader";

/* Three kinds of waiting. The cascade is for work measured in minutes; a
   skeleton holds the shape of content on its way; progress is for a known
   amount. The cascade takes the colour of the text it sits in. */
export function LoadingDemo() {
  return (
    <div className="@container grid w-full max-w-xl gap-4 @md:grid-cols-2">
      <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-4">
        <CascadeLoader className="size-5 text-primary-ink" label="Planning" />
        <div className="min-w-0">
          <p className="text-xs font-medium">Agent is planning the week</p>
          <p className="text-2xs text-muted-foreground">Reading 18 open tasks</p>
        </div>
      </div>

      <div className="flex flex-col justify-center gap-2 rounded-lg border border-border bg-card p-4">
        <div className="flex items-baseline justify-between text-2xs">
          <span className="font-medium">Importing from Linear</span>
          <span className="tabular-nums text-muted-foreground">64%</span>
        </div>
        <Progress value={64} aria-label="Import progress" />
      </div>

      <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 @md:col-span-2">
        <Skeleton className="size-8 shrink-0" />
        <div className="grid flex-1 gap-2">
          <Skeleton className="h-3 w-2/5" />
          <Skeleton className="h-3 w-4/5" />
        </div>
        <CascadeLoader className="size-4 text-muted-foreground" />
      </div>
    </div>
  );
}
