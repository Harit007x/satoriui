import { McpServer, ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { getRegistry } from "../registry";
import {
  findItem,
  getDesignSystemManifest,
  getInstallPlan,
  listItems,
  readItemFiles,
  requireItem,
  searchItems,
  toEntry,
} from "./catalog";

const SERVER_INSTRUCTIONS = `Satori UI is a shadcn/ui registry of animated React components (Tailwind v4, Motion, react-three-fiber) and complete design systems.
To add something to the user's project: find it with search_components or list_components, then call get_install_instructions and run its command from the project root. The command installs the files and npm packages. If the shadcn CLI is not an option, call get_component and write each file to its target path yourself, then install the listed dependencies.`;

const json = (value: unknown) => ({
  content: [{ type: "text" as const, text: JSON.stringify(value, null, 2) }],
});

const fail = (error: unknown) => ({
  isError: true,
  content: [{ type: "text" as const, text: error instanceof Error ? error.message : String(error) }],
});

const kindSchema = z
  .enum(["component", "design-system", "all"])
  .default("all")
  .describe('"component" for single components, "design-system" for full themes, or "all".');

/** A fresh server per request: the HTTP endpoint is stateless. */
export function createSatoriMcpServer() {
  const server = new McpServer(
    { name: "satoriui", title: "Satori UI", version: "2.0.0" },
    { instructions: SERVER_INSTRUCTIONS },
  );

  // ─── Tools ──────────────────────────────────────────────────────────────

  server.registerTool(
    "list_components",
    {
      title: "List components",
      description:
        "List every Satori UI component and design system with its description, dependencies and docs link.",
      inputSchema: { kind: kindSchema },
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async ({ kind }) => json(listItems(kind).map(toEntry)),
  );

  server.registerTool(
    "search_components",
    {
      title: "Search components",
      description:
        'Search Satori UI by keywords such as "button", "text reveal", "shader" or "dashboard theme". Results are ranked best first.',
      inputSchema: {
        query: z.string().min(1).describe("Keywords to match against name, title, description and dependencies."),
        kind: kindSchema,
      },
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async ({ query, kind }) => {
      const matches = searchItems(query, kind).map(toEntry);
      if (matches.length === 0) {
        return json({ matches, hint: "Nothing matched every word. Try fewer words or call list_components." });
      }
      return json({ matches });
    },
  );

  server.registerTool(
    "get_component",
    {
      title: "Get component",
      description:
        "Full details for one component or design system: registry entry, the source of every file with its target path, install instructions and a usage example.",
      inputSchema: {
        name: z.string().min(1).describe('Registry name, e.g. "kinetic-grid" or "cueit".'),
      },
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async ({ name }) => {
      try {
        const item = requireItem(name);
        const manifest = getDesignSystemManifest(item);
        return json({
          ...toEntry(item),
          install: getInstallPlan(item),
          files: readItemFiles(item),
          ...(manifest && {
            designSystem: {
              tagline: manifest.tagline,
              description: manifest.description,
              scopeClass: manifest.scopeClass,
              principles: manifest.principles,
              foundation: manifest.foundation,
              extras: manifest.extras,
            },
          }),
        });
      } catch (error) {
        return fail(error);
      }
    },
  );

  server.registerTool(
    "get_install_instructions",
    {
      title: "Get install instructions",
      description:
        "How to add one or more Satori UI items to the user's project: the shadcn command to run from the project root, the npm packages it brings, where files land, and any setup steps afterwards. Run the command yourself when you can.",
      inputSchema: {
        names: z.array(z.string().min(1)).min(1).describe('One or more registry names, e.g. ["pro-button", "shimmer-text"].'),
      },
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async ({ names }) => {
      try {
        const items = names.map(requireItem);
        const plans = items.map(getInstallPlan);
        const urls = plans.map((p) => p.command.replace("npx shadcn@latest add ", ""));
        return json({
          command: `npx shadcn@latest add ${urls.join(" ")}`,
          note: "Run from the project root of a shadcn/ui project (one with components.json). To use the short @satoriui/<name> form, add \"registries\": { \"@satoriui\": \"https://satoriui.site/r/{name}.json\" } to components.json.",
          items: plans,
        });
      } catch (error) {
        return fail(error);
      }
    },
  );

  // ─── Resources ──────────────────────────────────────────────────────────

  server.registerResource(
    "registry",
    "satoriui://registry",
    {
      title: "Satori UI registry",
      description: "The registry.json manifest: every installable item and its files.",
      mimeType: "application/json",
    },
    async (uri) => ({
      contents: [{ uri: uri.href, mimeType: "application/json", text: JSON.stringify(getRegistry(), null, 2) }],
    }),
  );

  server.registerResource(
    "component-source",
    new ResourceTemplate("satoriui://components/{name}", {
      list: async () => ({
        resources: listItems().map((item) => ({
          uri: `satoriui://components/${item.name}`,
          name: item.name,
          title: `${item.title} source`,
          mimeType: "text/plain",
          description: item.description,
        })),
      }),
      complete: {
        name: (value) =>
          listItems()
            .map((item) => item.name)
            .filter((n) => n.startsWith(value.toLowerCase())),
      },
    }),
    {
      title: "Component source",
      description: "Every file of one Satori UI item, each headed by its target path.",
      mimeType: "text/plain",
    },
    async (uri, { name }) => {
      const item = requireItem(String(name));
      const text = readItemFiles(item)
        .map((f) => `// File: ${f.target}\n\n${f.content}`)
        .join("\n\n// ────────────────────────────────────────\n\n");
      return { contents: [{ uri: uri.href, mimeType: "text/plain", text }] };
    },
  );

  // ─── Prompts ────────────────────────────────────────────────────────────

  server.registerPrompt(
    "explain-component",
    {
      title: "Explain a component",
      description: "Setup steps, required packages and a usage example for one Satori UI item.",
      argsSchema: { name: z.string().describe('Registry name, e.g. "kinetic-grid".') },
    },
    async ({ name }) => {
      const item = findItem(name);
      if (!item) {
        return {
          messages: [
            {
              role: "user",
              content: {
                type: "text",
                text: `I asked about the Satori UI item "${name}", but it is not in the registry. Call search_components to find what I meant, then explain that instead.`,
              },
            },
          ],
        };
      }
      const details = { ...toEntry(item), install: getInstallPlan(item), files: readItemFiles(item) };
      return {
        description: `Explain ${item.title}`,
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text: `Explain how to add and use the Satori UI ${details.kind} "${item.name}" (${item.title}) in my project.

Cover: what it does, the install command, the packages it needs, any setup after install, its props, and a clean usage example. Base everything on the source below rather than guessing.

${JSON.stringify(details, null, 2)}`,
            },
          },
        ],
      };
    },
  );

  server.registerPrompt(
    "recommend-component",
    {
      title: "Recommend a component",
      description: "Describe a UI need and get matching Satori UI components back.",
      argsSchema: { useCase: z.string().describe('E.g. "an eye-catching subscribe button".') },
    },
    async ({ useCase }) => ({
      description: "Recommend Satori UI components",
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `I need: "${useCase}". Recommend the Satori UI components or design systems that fit, say why each one fits, and give the install command for your top pick.

Available items:
${JSON.stringify(
  listItems().map((item) => ({ name: item.name, kind: toEntry(item).kind, title: item.title, description: item.description })),
  null,
  2,
)}`,
          },
        },
      ],
    }),
  );

  return server;
}
