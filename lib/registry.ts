import fs from "fs";
import path from "path";
import { flattenComponentsNav, FlatNavItem } from "@/utils/constants";
import { getComponentSource } from "./component-source";

export type RegistryFile = {
  path: string;
  type: string;
  target: string;
};

export type RegistryItem = {
  name: string;
  type: string;
  title: string;
  description?: string;
  dependencies?: string[];
  devDependencies?: string[];
  registryDependencies?: string[];
  files: RegistryFile[];
  /** `usage` is a hand-written JSX example, shown in the docs and the MCP server. */
  meta?: { usage?: string };
};

type Registry = { name: string; homepage: string; items: RegistryItem[] };

let cached: Registry | null = null;

/** Reads registry.json from the repo root (server only). */
export function getRegistry(): Registry {
  if (cached) return cached;
  const file = path.join(process.cwd(), "registry.json");
  cached = JSON.parse(fs.readFileSync(file, "utf-8")) as Registry;
  return cached;
}

export function getRegistryItem(name: string): RegistryItem | undefined {
  return getRegistry().items.find((item) => item.name === name);
}

export type ExportInfo = {
  /** Identifier to import, e.g. "PulseButton". */
  identifier: string;
  isDefault: boolean;
  acceptsChildren: boolean;
};

const toPascal = (slug: string) =>
  slug
    .split(/[-_]/)
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join("");

/** Works out how a component is exported so a usage snippet can be generated. */
export function getExportInfo(name: string, source: string): ExportInfo {
  const acceptsChildren = /\bchildren\b/.test(source);

  const defaultFn = source.match(/export\s+default\s+(?:async\s+)?function\s+([A-Z]\w*)/);
  if (defaultFn) return { identifier: defaultFn[1], isDefault: true, acceptsChildren };

  const defaultIdent = source.match(/export\s+default\s+([A-Z]\w*)\s*;?/);
  if (defaultIdent) return { identifier: defaultIdent[1], isDefault: true, acceptsChildren };

  const named = source.match(/export\s+(?:const|function)\s+([A-Z]\w*)/);
  if (named) return { identifier: named[1], isDefault: false, acceptsChildren };

  const braced = source.match(/export\s*\{\s*([A-Z]\w*)/);
  if (braced) return { identifier: braced[1], isDefault: false, acceptsChildren };

  return { identifier: toPascal(name), isDefault: true, acceptsChildren };
}

/**
 * A complete file that imports the component and renders it. `usage` is the
 * item's hand-written JSX from registry.json (meta.usage); without one, a bare
 * element is generated.
 */
export function buildUsageSnippet(target: string, info: ExportInfo, usage?: string): string {
  const modulePath = "@/" + target.replace(/\.tsx?$/, "");
  const importLine = info.isDefault
    ? `import ${info.identifier} from "${modulePath}";`
    : `import { ${info.identifier} } from "${modulePath}";`;

  const jsx = usage
    ? usage
        .split("\n")
        .map((line) => `    ${line}`)
        .join("\n")
    : info.acceptsChildren
      ? `    <${info.identifier}>\n      {/* your content */}\n    </${info.identifier}>`
      : `    <${info.identifier} />`;

  return `${importLine}\n\nexport default function Example() {\n  return (\n${jsx}\n  );\n}`;
}

export type ComponentDocData = {
  item: RegistryItem;
  nav: FlatNavItem;
  prev: FlatNavItem | null;
  next: FlatNavItem | null;
  source: string;
  target: string;
  exportInfo: ExportInfo;
  usage: string;
};

/** Everything a component doc page needs, resolved on the server. */
export function getComponentDocData(name: string): ComponentDocData {
  const item = getRegistryItem(name);
  if (!item) throw new Error(`Component "${name}" is not in registry.json`);

  const flat = flattenComponentsNav();
  const index = flat.findIndex((n) => n.name === name);
  const nav = flat[index] ?? {
    title: item.title,
    name,
    path: `/components/${name}`,
    group: "Components",
    groupSlug: "components",
  };

  const source = getComponentSource(name);
  const target = item.files[0]?.target ?? `components/satori-ui/${name}.tsx`;
  const exportInfo = getExportInfo(name, source);

  return {
    item,
    nav,
    prev: index > 0 ? flat[index - 1] : null,
    next: index >= 0 && index < flat.length - 1 ? flat[index + 1] : null,
    source,
    target,
    exportInfo,
    usage: buildUsageSnippet(target, exportInfo, item.meta?.usage),
  };
}
