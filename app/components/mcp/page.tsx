import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CodeView } from "@/components/docs/code-view";
import { Toc } from "@/components/docs/toc";
import { MCP_URL, GITHUB_URL } from "@/utils/constants";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "MCP server and agent skill",
  description:
    "Connect the Satori UI MCP server to Claude, Cursor or VS Code, or install the agent skill, so your AI assistant can search and install React components. No key needed.",
  path: "/components/mcp",
  og: "mcp",
});

const TOC = [
  { id: "what-it-does", label: "What it does" },
  { id: "claude-code", label: "Claude Code" },
  { id: "claude-desktop", label: "Claude Desktop" },
  { id: "cursor", label: "Cursor" },
  { id: "vscode", label: "VS Code" },
  { id: "tools", label: "Tools and prompts" },
  { id: "agent-skill", label: "Agent skill" },
];

const cursorConfig = `{
  "mcpServers": {
    "satoriui": {
      "url": "${MCP_URL}"
    }
  }
}`;

const vscodeConfig = `{
  "servers": {
    "satoriui": {
      "type": "http",
      "url": "${MCP_URL}"
    }
  }
}`;

const SKILL_COMMAND = "npx skills add Harit007x/satoriui --skill satoriui";

const TOOLS = [
  ["list_components", "Every component and design system with its description and dependencies."],
  ["search_components", "Ranked keyword search across names, descriptions and dependencies."],
  ["get_component", "Registry entry, the source of every file with its target path, and a usage example."],
  ["get_install_instructions", "The shadcn command for one or more items, the packages they bring and any setup after."],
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
              {MCP_URL}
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
            The server is hosted at{" "}
            <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">{MCP_URL}</code>, so there is
            nothing to install and no API key. It is served from the same registry as the shadcn
            CLI, so it always matches the published components. Your assistant finds the right
            component, then runs the shadcn command or writes the files into your project itself.
          </p>
        </Section>

        <Section id="claude-code" n="02" title="Claude Code">
          <p className="text-[14px] leading-relaxed text-muted-foreground">
            Register the server once from your terminal. Add{" "}
            <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">--scope user</code> to make it
            available in every project.
          </p>
          <CodeView
            code={`claude mcp add --transport http satoriui ${MCP_URL}`}
            filename="terminal"
            showLineNumbers={false}
          />
        </Section>

        <Section id="claude-desktop" n="03" title="Claude Desktop">
          <p className="text-[14px] leading-relaxed text-muted-foreground">
            Open <strong className="font-medium text-foreground">Settings → Connectors</strong>, choose{" "}
            <strong className="font-medium text-foreground">Add custom connector</strong>, name it Satori UI
            and paste the server URL. The same connector works on claude.ai.
          </p>
          <CodeView code={MCP_URL} filename="Remote MCP server URL" showLineNumbers={false} />
        </Section>

        <Section id="cursor" n="04" title="Cursor">
          <p className="text-[14px] leading-relaxed text-muted-foreground">
            Add the server under Cursor settings → MCP, or drop this into{" "}
            <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">.cursor/mcp.json</code>.
          </p>
          <CodeView code={cursorConfig} filename=".cursor/mcp.json" language="json" />
        </Section>

        <Section id="vscode" n="05" title="VS Code">
          <p className="text-[14px] leading-relaxed text-muted-foreground">
            For GitHub Copilot agent mode, add this to{" "}
            <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">.vscode/mcp.json</code>.
          </p>
          <CodeView code={vscodeConfig} filename=".vscode/mcp.json" language="json" />
        </Section>

        <Section id="tools" n="06" title="Tools and prompts">
          <div className="grid gap-6 sm:grid-cols-2">
            <DefinitionList heading="Tools" items={TOOLS} />
            <DefinitionList heading="Prompts" items={PROMPTS} />
          </div>
          <p className="text-[14px] leading-relaxed text-muted-foreground">
            Try asking: <em>“Add the Satori UI pro button to my pricing page.”</em> The assistant
            will run the install command, add the packages and wire up a usage example.
          </p>
        </Section>

        <Section id="agent-skill" n="07" title="Agent skill">
          <p className="text-[14px] leading-relaxed text-muted-foreground">
            Coding agents that support skills (Claude Code, Cursor, Codex and others) can also
            install the Satori UI skill. It teaches the agent which component fits a request, how
            to install it and the props that matter, and uses this MCP server when it is connected.
          </p>
          <CodeView code={SKILL_COMMAND} filename="terminal" showLineNumbers={false} />
          <p className="text-[14px] leading-relaxed text-muted-foreground">
            Read the skill on{" "}
            <a
              href={`${GITHUB_URL}/blob/main/skills/satoriui/SKILL.md`}
              target="_blank"
              rel="noreferrer"
              className="text-foreground underline underline-offset-4"
            >
              GitHub
            </a>
            .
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
