import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { CopyButton } from "@/components/docs/copy-button";
import { MCP_URL } from "@/utils/constants";

const CLIENTS = ["Claude Code", "Claude Desktop", "Cursor", "VS Code"];

export function McpSection() {
  const command = `claude mcp add --transport http satoriui ${MCP_URL}`;

  return (
    <div className="grid grid-cols-1 border-t border-dashed border-foreground/12 lg:grid-cols-[1fr_1.15fr]">
      <div className="flex min-w-0 flex-col justify-center gap-6 px-5 py-14 sm:px-10">
        <p className="eyebrow">MCP server</p>
        <h2 className="text-3xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-4xl">
          Your agent already
          <span className="text-muted-foreground"> knows the library.</span>
        </h2>
        <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground">
          Point any MCP client at the site. Your assistant can search every component, read its source
          and run the right install command. Nothing to install, no API key.
        </p>
        <div className="flex items-center gap-2 rounded-lg border bg-code py-1 pl-3 pr-1">
          <span className="select-none font-mono text-[12px] text-muted-foreground/60">$</span>
          <code className="thin-scrollbar flex-1 overflow-x-auto whitespace-nowrap font-mono text-[12px] text-foreground">
            {command}
          </code>
          <CopyButton value={command} />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {CLIENTS.map((client) => (
            <span key={client} className="rounded-full border bg-background px-2.5 py-1 text-[12px] text-muted-foreground">
              {client}
            </span>
          ))}
          <Link
            href="/components/mcp"
            className="group ml-1 inline-flex items-center gap-1 text-[13px] font-medium text-foreground"
          >
            Setup guide
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

      <div className="hatch-fill flex min-w-0 items-center border-t border-dashed border-foreground/12 p-4 sm:p-8 lg:border-l lg:border-t-0">
        <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-[#0d0d0f] font-mono text-[12px] leading-[1.75] text-white/70 shadow-xl">
          <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="ml-3 text-[11px] text-white/35">claude · ~/acme-web</span>
          </div>
          <div className="space-y-3 p-5">
            <p>
              <span className="text-[#9ecbff]">›</span>{" "}
              <span className="text-white">Add a launch countdown to the pricing page.</span>
            </p>
            <ToolCall name="search_components" args='{ "query": "countdown" }' result="flip-clock · Flip Clock" />
            <ToolCall name="get_install_instructions" args='{ "names": ["flip-clock"] }' result="1 command · motion" />
            <p className="text-white/45">
              <span className="text-white/30">$</span> npx shadcn@latest add https://satoriui.site/r/flip-clock.json
            </p>
            <p className="flex items-start gap-2 text-white">
              <Check className="mt-1 size-3.5 shrink-0 text-[#4ade80]" />
              Added a FlipClock countdown to app/pricing/page.tsx, ending at launch on Dec 1.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ToolCall({ name, args, result }: { name: string; args: string; result: string }) {
  return (
    <div className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-2">
      <p>
        <span className="text-[#c4b5fd]">satoriui</span>
        <span className="text-white/30"> · </span>
        <span className="text-white">{name}</span>
        <span className="text-white/40"> {args}</span>
      </p>
      <p className="text-white/45">
        <span className="text-white/25">└ </span>
        {result}
      </p>
    </div>
  );
}
