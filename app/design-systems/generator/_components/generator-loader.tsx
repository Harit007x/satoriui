"use client";

import dynamic from "next/dynamic";

/**
 * The generator reads its starting system from the share link in the URL
 * hash, which the server never sees, so it renders on the client only.
 */
const Generator = dynamic(() => import("./generator").then((m) => m.Generator), {
  ssr: false,
  loading: () => (
    <div className="grid gap-6 xl:grid-cols-[19rem_1fr]">
      <div className="h-[640px] animate-pulse rounded-xl border bg-muted/40" />
      <div className="h-[640px] animate-pulse rounded-xl border bg-muted/40" />
    </div>
  ),
});

export function GeneratorLoader({ contract }: { contract: string }) {
  return <Generator contract={contract} />;
}
