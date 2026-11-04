import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CodeView } from "@/components/docs/code-view";
import { Toc } from "@/components/docs/toc";
import { MCP_PACKAGE, GITHUB_URL } from "@/utils/constants";

export const metadata: Metadata = {
  title: "MCP Server",
  description:
    "Connect the Satori UI MCP server to Claude, Cursor or any MCP client so your assistant can search and install components.",
};

const TOC = [
  { id: "what-it-does", label: "What it does" },
  { id: "claude-code", label: "Claude Code" },
  { id: "claude-desktop", label: "Claude Desktop" },
  { id: "cursor", label: "Cursor" },
  { id: "tools", label: "Tools and prompts" },
];

const claudeDesktopConfig = `{
  "mcpServers": {
    "satoriui": {
      "command": "npx",
      "args": ["-y", "${MCP_PACKAGE}"]
    }
  }
}`;

const cursorConfig = `{
  "mcpServers": {
    "satoriui": {
      "command": "npx",
      "args": ["-y", "${MCP_PACKAGE}"]
    }
  }
}`;

const TOOLS = [
  ["list_components", "Every component with its description and dependencies."],
  ["search_components", "Find components by name, title, description or dependency."],
  ["get_component", "Full registry entry plus the TypeScript source."],
  ["install_component", "Writes the component file into your project and lists the packages to add."],
];

const PROMPTS = [
  ["explain-component", "Step-by-step setup and a usage example for one component."],
  ["recommend-component", "Describe your UI need and get matching components back."],
];

export default function McpPage() {
  return (
    <div className="flex gap-10 xl:gap-14">
      <article className="min-w-0 flex-1 py-8 lg:px-10 lg:py-10 xl:max-w-3xl 2xl:max-w-4xl">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-[12.5px] text-muted-foreground">
          <Link href="/components" className="transition-colors hover:text-foreground">
            Getting started
          </Link>
          <ChevronRight className="size-3" />
          <span className="text-foreground">MCP Server</span>
        </nav>

        <header className="mb-10 space-y-4">
          <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            MCP Server
          </h1>
          <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
            The Satori UI Model Context Protocol server gives AI coding assistants direct access
            to the component library. Ask your assistant for a component and it can search the
            registry, read the source and install it into your project.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <span className="inline-flex h-6 items-center rounded-md border bg-muted/50 px-2 font-mono text-[11px] text-muted-foreground">
              npm: {MCP_PACKAGE}
            </span>
            <a
              href={`${GITHUB_URL}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-6 items-center rounded-md border bg-background px-2 text-[11.5px] text-muted-foreground transition-colors hover:text-foreground"
            >
              Source on GitHub
            </a>
          </div>
        </header>

        <Section id="what-it-does" n="01" title="What it does">
          <p className="text-[14px] leading-relaxed text-muted-foreground">
            The server runs locally over stdio and needs no API key. By default it reads the
            registry straight from GitHub, so it always reflects the published components. Set{" "}
            <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">SATORIUI_PATH</code>{" "}
            to a local checkout if you are developing components yourself.
          </p>
        </Section>

        <Section id="claude-code" n="02" title="Claude Code">
          <p className="text-[14px] leading-relaxed text-muted-foreground">
            Register the server once from your terminal. It becomes available in every session
            for the current project.
          </p>
          <CodeView
            code={`claude mcp add satoriui -- npx -y ${MCP_PACKAGE}`}
            filename="terminal"
            showLineNumbers={false}
          />
        </Section>

        <Section id="claude-desktop" n="03" title="Claude Desktop">
          <p className="text-[14px] leading-relaxed text-muted-foreground">
            Add the server to <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">claude_desktop_config.json</code>{" "}
            and restart the app. On Windows the file lives in{" "}
            <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">%APPDATA%\Claude</code>, on macOS in{" "}
            <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">~/Library/Application Support/Claude</code>.
          </p>
          <CodeView code={claudeDesktopConfig} filename="claude_desktop_config.json" language="json" />
        </Section>

        <Section id="cursor" n="04" title="Cursor">
          <p className="text-[14px] leading-relaxed text-muted-foreground">
            Open Cursor settings, go to MCP and add a new server with the command{" "}
            <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">npx -y {MCP_PACKAGE}</code>, or
            drop this into <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">.cursor/mcp.json</code>.
          </p>
          <CodeView code={cursorConfig} filename=".cursor/mcp.json" language="json" />
        </Section>

        <Section id="tools" n="05" title="Tools and prompts">
          <div className="grid gap-6 sm:grid-cols-2">
            <DefinitionList heading="Tools" items={TOOLS} />
            <DefinitionList heading="Prompts" items={PROMPTS} />
          </div>
          <p className="text-[14px] leading-relaxed text-muted-foreground">
            Try asking: <em>“Add the Satori UI pulse button to my pricing page.”</em> The assistant
            will install the file, tell you which packages to add and show a usage example.
          </p>
        </Section>
      </article>

      <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-60 shrink-0 xl:block">
        <div className="py-10">
          <Toc items={TOC} />
        </div>
      </aside>
    </div>
  );
}

function Section({
  id,
  n,
  title,
  children,
}: {
  id: string;
  n: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mb-12 scroll-mt-24 space-y-4">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-[11px] text-muted-foreground/60">{n}</span>
        <h2 className="text-xl font-semibold leading-none tracking-tight">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function DefinitionList({ heading, items }: { heading: string; items: string[][] }) {
  return (
    <div className="rounded-xl border bg-card p-4">
      <p className="eyebrow mb-3">{heading}</p>
      <dl className="space-y-3">
        {items.map(([term, desc]) => (
          <div key={term}>
            <dt className="font-mono text-[12.5px] text-foreground">{term}</dt>
            <dd className="text-[12.5px] leading-relaxed text-muted-foreground">{desc}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
