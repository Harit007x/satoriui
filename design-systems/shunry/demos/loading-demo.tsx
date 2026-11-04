"use client";

import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { CascadeLoader } from "@/components/satori-ui/shunry/cascade-loader";

/* Three kinds of waiting. The cascade is for work measured in minutes; a
   skeleton holds the shape of content on its way; progress is for a known
   amount. The cascade takes the colour of the text it sits in. */
export function LoadingDemo() {
  return (
    <div className="@container grid w-full max-w-xl gap-3 @md:grid-cols-2">
      <div className="flex items-center gap-3 rounded-tile squircle border border-separator bg-surface p-4 shadow-(--ds-elev-sm)">
        <CascadeLoader className="size-5 text-action" label="Drafting" />
        <div className="min-w-0">
          <p className="text-callout font-medium">Drafting your morning thread</p>
          <p className="text-subhead text-muted-foreground">Reading 3 saved signals</p>
        </div>
      </div>

      <div className="flex flex-col justify-center gap-2 rounded-tile squircle border border-separator bg-surface p-4 shadow-(--ds-elev-sm)">
        <div className="flex items-baseline justify-between gap-2">
          <span className="mono-label text-tertiary">Importing posts</span>
          <span className="mono-value">64%</span>
        </div>
        <Progress value={64} aria-label="Import progress" />
      </div>

      <div className="flex items-center gap-3 rounded-tile squircle border border-separator bg-surface p-4 shadow-(--ds-elev-sm) @md:col-span-2">
        <Skeleton className="size-9 shrink-0" />
        <div className="grid flex-1 gap-2">
          <Skeleton className="h-3.5 w-2/5" />
          <Skeleton className="h-3.5 w-4/5" />
        </div>
        <CascadeLoader className="size-4 text-tertiary" />
      </div>
    </div>
  );
}
