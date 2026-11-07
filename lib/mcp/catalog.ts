import fs from "node:fs";
import path from "node:path";
import { getDesignSystem } from "@/design-systems";
import { getBlock } from "@/design-systems/blocks/manifest";
import type { DesignSystemManifest } from "@/design-systems/types";
import { flattenComponentsNav, SITE_URL } from "@/utils/constants";
import { buildUsageSnippet, getExportInfo, getRegistry, type RegistryItem } from "../registry";

/**
 * Data layer for the MCP server. Everything is read from registry.json and the
 * source files it points at, so the server always matches what `shadcn add`
 * would install from this deployment.
 */

export type ItemKind = "component" | "design-system" | "block";

export type CatalogEntry = {
  name: string;
  kind: ItemKind;
  title: string;
  description?: string;
  dependencies: string[];
  registryDependencies: string[];
  docs: string;
  install: string;
};

export type ItemFile = { path: string; target: string; type: string; content: string };

export type InstallPlan = {
  name: string;
  kind: ItemKind;
  /** One command that installs files and npm packages in a shadcn project. */
  command: string;
  /** The same, for projects that registered @satoriui in components.json. */
  namespacedCommand: string;
  dependencies: string[];
  devDependencies: string[];
  /** shadcn/ui primitives the item expects (installed by the command). */
  registryDependencies: string[];
  /** Where each file lands, relative to the project root. `~/` is the root. */
  files: { target: string; type: string }[];
  /** What to do after the files are in place. */
  steps: string[];
  usage?: string;
};

// Design systems and blocks are both registry:block items; blocks are the
// ones listed in the blocks manifest.
export const kindOf = (item: RegistryItem): ItemKind =>
  item.type !== "registry:block" ? "component" : getBlock(item.name) ? "block" : "design-system";

export const registryUrl = (name: string) => `${SITE_URL}/r/${name}.json`;

/** Page paths keyed by registry name. A page slug can differ from its
 * registry name (keyboard lives at /components/keyboard-ui). */
const componentPaths = new Map(
  flattenComponentsNav().flatMap((nav) => (nav.name ? [[nav.name, nav.path] as const] : [])),
);

export function docsUrl(item: RegistryItem): string {
  const kind = kindOf(item);
  if (kind === "design-system") return `${SITE_URL}/design-systems/${item.name}`;
  if (kind === "block") return `${SITE_URL}/design-systems/blocks/${item.name}`;
  return `${SITE_URL}${componentPaths.get(item.name) ?? `/components/${item.name}`}`;
}

export function listItems(kind: ItemKind | "all" = "all"): RegistryItem[] {
  const items = getRegistry().items;
  return kind === "all" ? items : items.filter((item) => kindOf(item) === kind);
}

export function findItem(name: string): RegistryItem | undefined {
  const wanted = name.trim().toLowerCase().replace(/^@satoriui\//, "");
  return getRegistry().items.find((item) => item.name.toLowerCase() === wanted);
}

/** Like findItem, but the error names the closest matches. */
export function requireItem(name: string): RegistryItem {
  const item = findItem(name);
  if (item) return item;
  const suggestions = searchItems(name).slice(0, 3).map((i) => i.name);
  const hint = suggestions.length
    ? ` Did you mean: ${suggestions.join(", ")}?`
    : " Call list_components to see every name.";
  throw new Error(`"${name}" is not in the Satori UI registry.${hint}`);
}

export function toEntry(item: RegistryItem): CatalogEntry {
  return {
    name: item.name,
    kind: kindOf(item),
    title: item.title,
    description: item.description,
    dependencies: item.dependencies ?? [],
    registryDependencies: item.registryDependencies ?? [],
    docs: docsUrl(item),
    install: `npx shadcn@latest add ${registryUrl(item.name)}`,
  };
}

/**
 * Ranks items against a free-text query. Every word must match somewhere;
 * a hit in the name counts most, then the title, then the rest.
 */
export function searchItems(query: string, kind: ItemKind | "all" = "all"): RegistryItem[] {
  const words = query.toLowerCase().split(/[\s,]+/).filter(Boolean);
  if (words.length === 0) return listItems(kind);

  const scored = listItems(kind).map((item) => {
    const fields = {
      name: item.name.toLowerCase(),
      title: item.title.toLowerCase(),
      description: (item.description ?? "").toLowerCase(),
      deps: [...(item.dependencies ?? []), ...(item.registryDependencies ?? [])].join(" ").toLowerCase(),
      kind: kindOf(item).replace("-", " "),
    };
    let score = 0;
    for (const word of words) {
      const hit =
        (fields.name.includes(word) ? 8 : 0) +
        (fields.title.includes(word) ? 4 : 0) +
        (fields.description.includes(word) ? 2 : 0) +
        (fields.deps.includes(word) || fields.kind.includes(word) ? 1 : 0);
      if (hit === 0) return { item, score: 0 };
      score += hit;
    }
    return { item, score };
  });

  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((s) => s.item);
}

export function readItemFiles(item: RegistryItem): ItemFile[] {
  const root = process.cwd();
  return item.files.map((file) => {
    const absolute = path.resolve(root, file.path);
    if (!absolute.startsWith(root + path.sep)) {
      throw new Error(`Registry path escapes the project: ${file.path}`);
    }
    return {
      path: file.path,
      target: file.target,
      type: file.type,
      content: fs.readFileSync(absolute, "utf-8").replace(/\r\n/g, "\n"),
    };
  });
}

function designSystemSteps(ds: DesignSystemManifest): string[] {
  const steps = [
    `Import the stylesheet at the top of the global CSS file, after Tailwind: @import "tailwindcss"; @import "tw-animate-css"; @import "../styles/${ds.slug}.css"; (adjust the relative path to where styles/ landed).`,
    `Add the scope class to the root element: <html lang="en" className="${ds.scopeClass}">. Putting it on a subtree instead themes only that subtree, but dialog overlays then need the class on their content.`,
    `Load the fonts in app/layout.tsx:\n${ds.fontSetup.code}\n${ds.fontSetup.note}`,
  ];
  if (ds.textSizes.length > 0) {
    const list = ds.textSizes.map((s) => `"${s}"`).join(", ");
    steps.push(
      `Teach tailwind-merge the custom type steps in lib/utils.ts, otherwise cn() drops classes like text-${ds.textSizes[0]}: const twMerge = extendTailwindMerge({ extend: { classGroups: { "font-size": [{ text: [${list}] }] } } });`,
    );
  }
  if (ds.extras.length > 0) {
    steps.push(
      `Extras are imported from @/components/satori-ui/${ds.slug}/<file>: ${ds.extras
        .map((e) => `${e.name} (${e.file}): ${e.description}`)
        .join("; ")}.`,
    );
  }
  return steps;
}

export function getInstallPlan(item: RegistryItem): InstallPlan {
  const kind = kindOf(item);
  const plan: InstallPlan = {
    name: item.name,
    kind,
    command: `npx shadcn@latest add ${registryUrl(item.name)}`,
    namespacedCommand: `npx shadcn@latest add @satoriui/${item.name}`,
    dependencies: item.dependencies ?? [],
    devDependencies: item.devDependencies ?? [],
    registryDependencies: item.registryDependencies ?? [],
    files: item.files.map((f) => ({ target: f.target, type: f.type })),
    steps: [],
  };

  if (kind === "design-system") {
    const ds = getDesignSystem(item.name);
    if (ds) plan.steps = designSystemSteps(ds);
    return plan;
  }

  const block = kind === "block" ? getBlock(item.name) : undefined;
  if (block) {
    const from = `@/components/satori-ui/blocks/${block.files[0].replace(/\.tsx$/, "")}`;
    plan.usage = `import { ${block.exportName} } from "${from}";\n\nexport default function Page() {\n  return <${block.exportName} />;\n}`;
    plan.steps.push(
      "A block takes its look from a Satori UI design system (cueit, skita or folio). Install one first if the project has none, and render the block inside its scope class.",
    );
    return plan;
  }

  const [main] = readItemFiles(item);
  if (main) {
    plan.usage = buildUsageSnippet(main.target, getExportInfo(item.name, main.content), item.meta?.usage);
    plan.steps.push(
      "Components import cn from @/lib/utils (standard in shadcn projects) and need Tailwind CSS v4.",
    );
  }
  return plan;
}

export function getDesignSystemManifest(item: RegistryItem): DesignSystemManifest | undefined {
  return kindOf(item) === "design-system" ? getDesignSystem(item.name) : undefined;
}
