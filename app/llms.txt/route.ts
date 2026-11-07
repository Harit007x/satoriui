import { DESIGN_SYSTEMS } from "@/design-systems";
import { docsUrl, kindOf, listItems, registryUrl } from "@/lib/mcp/catalog";
import { getRegistry } from "@/lib/registry";
import { MCP_URL, SITE_NAME, SITE_URL } from "@/utils/constants";

/**
 * /llms.txt (https://llmstxt.org): a plain-markdown index of the library for
 * coding agents. Built from registry.json at build time, so it lists exactly
 * what `shadcn add` can install from this deployment.
 */

export const dynamic = "force-static";

const line = (title: string, url: string, note?: string) =>
  `- [${title}](${url})${note ? `: ${note}` : ""}`;

function buildLlmsTxt(): string {
  const registry = getRegistry();
  const components = listItems("component");
  const systems = listItems("design-system");
  const blocks = listItems("block");

  const systemLines = systems.map((item) => {
    const ds = DESIGN_SYSTEMS.find((d) => d.slug === item.name);
    return line(item.title, docsUrl(item), ds ? `${ds.tagline} ${item.description ?? ""}`.trim() : item.description);
  });

  const componentLines = components.map((item) => {
    const deps = item.dependencies?.length ? ` Needs: ${item.dependencies.join(", ")}.` : "";
    return line(item.title, docsUrl(item), `${item.description ?? ""}${deps}`.trim());
  });

  const blockLines = blocks.map((item) => line(item.title, docsUrl(item), item.description));

  const registryLines = registry.items.map((item) =>
    line(`${item.name}.json`, registryUrl(item.name), kindOf(item).replace("-", " ")),
  );

  return [
    `# ${SITE_NAME}`,
    "",
    "> Animated React components and complete design systems, distributed as a shadcn/ui registry. Built with React 19, Tailwind CSS v4 and Motion. Components are installed as source into your project with the shadcn CLI, so you own the code. MIT licensed.",
    "",
    "Install any item with `npx shadcn@latest add @satoriui/<name>` (the `@satoriui` namespace is in the shadcn registry directory) or with its full URL, `npx shadcn@latest add " +
      `${SITE_URL}/r/<name>.json\`. Components import \`cn\` from \`@/lib/utils\` and need Tailwind CSS v4. Animated components honour \`prefers-reduced-motion\`.`,
    "",
    "A design system is one scoped stylesheet that re-skins the shadcn/ui primitives, plus the few components the system adds. After installing one, import its stylesheet after Tailwind, put its scope class on <html>, and load its fonts; each design system page lists the exact steps.",
    "",
    "## Design systems",
    "",
    ...systemLines,
    "",
    "## Blocks",
    "",
    "Screens and page sections written against the design systems' shared contract, so each one takes the look of whichever system is installed.",
    "",
    ...blockLines,
    "",
    "## Components",
    "",
    ...componentLines,
    "",
    "## For agents",
    "",
    line("MCP server", MCP_URL, "Streamable HTTP, no key. Tools: list_components, search_components, get_component, get_install_instructions."),
    line("MCP setup guide", `${SITE_URL}/components/mcp`),
    line("Registry index", `${SITE_URL}/r/registry.json`, "every installable item in shadcn registry format"),
    "",
    "## Optional",
    "",
    ...registryLines,
    "",
  ].join("\n");
}

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
