import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { MCP_PACKAGE } from "@/utils/constants";
import { CopyButton } from "./copy-button";

/** Small promo for the Satori UI MCP server, shown in the docs right rail. */
export function McpCard() {
  const command = `npx -y ${MCP_PACKAGE}`;
  return (
    <div className="relative overflow-hidden rounded-xl border bg-foreground p-4 text-background">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-primary/40 blur-2xl"
      />
      <div className="relative space-y-3">
        <div className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-background/60">
          <Sparkles className="size-3" />
          Build with AI
        </div>
        <p className="text-[15px] font-semibold leading-snug tracking-tight">
          Let your assistant install components for you.
        </p>
        <p className="text-[12.5px] leading-relaxed text-background/65">
          The Satori UI MCP server lets Claude, Cursor and other agents search, read and install
          any component into your project.
        </p>
        <div className="flex items-center gap-2 rounded-md bg-background/10 py-1.5 pl-2.5 pr-1 font-mono text-[12px]">
          <span className="flex-1 truncate">{command}</span>
          <CopyButton value={command} className="text-background/70 hover:bg-background/10 hover:text-background" />
        </div>
        <Link
          href="/components/mcp"
          className="inline-flex items-center gap-1 text-[12.5px] font-medium text-background/90 underline-offset-4 hover:underline"
        >
          Setup guide
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>
    </div>
  );
}
