#!/usr/bin/env node
/**
 * Checks that every registry item can be installed as published.
 *
 *   node scripts/check-registry.mjs
 *
 * For each item in registry.json:
 *   - the metadata is complete and the name is unique
 *   - every listed file exists and has a target
 *   - every package the source imports is declared in `dependencies`
 *     (a missing one installs fine and then fails to compile in the user's app)
 *   - every `@/components/ui/*` import is covered by `registryDependencies`
 *   - every relative or `@/components/satori-ui/*` import ships with the item
 *   - public/r/<name>.json exists and matches the source (run `pnpm registry:build`)
 *   - components have a docs page entry and a date in lib/component-dates.ts
 *
 * Exits 1 with a list of problems, so CI fails before a broken item ships.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const exists = (p) => fs.existsSync(path.join(root, p));
const normalise = (s) => s.replace(/\r\n/g, "\n");

// Provided by every project these items install into.
const PROVIDED = new Set(["react", "react-dom", "next"]);
// Standard shadcn helpers every shadcn project already has.
const PROVIDED_ALIASES = new Set(["@/lib/utils"]);
const TYPES = new Set(["registry:component", "registry:block", "registry:ui", "registry:lib", "registry:hook", "registry:file", "registry:style"]);

const registry = JSON.parse(read("registry.json"));
const navSource = read("utils/constants.ts");
const datesSource = exists("lib/component-dates.ts") ? read("lib/component-dates.ts") : "";
const problems = [];
const seen = new Set();

const packageOf = (spec) =>
  spec.startsWith("@") ? spec.split("/").slice(0, 2).join("/") : spec.split("/")[0];

function importsOf(source) {
  const specs = new Set();
  const re = /(?:import|export)\s[^'"]*?from\s*["']([^"']+)["']|import\s*["']([^"']+)["']|import\(\s*["']([^"']+)["']\s*\)/g;
  for (const m of source.matchAll(re)) specs.add(m[1] ?? m[2] ?? m[3]);
  return [...specs];
}

for (const item of registry.items) {
  const where = `${item.name ?? "(unnamed)"}`;
  const fail = (msg) => problems.push(`${where}: ${msg}`);

  if (!item.name || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(item.name)) fail("name must be kebab-case");
  if (seen.has(item.name)) fail("duplicate name");
  seen.add(item.name);
  if (!TYPES.has(item.type)) fail(`unknown type "${item.type}"`);
  if (!item.title) fail("missing title");
  if (!item.description) fail("missing description");
  if (!Array.isArray(item.files) || item.files.length === 0) {
    fail("no files");
    continue;
  }

  const declared = new Set([...(item.dependencies ?? []), ...(item.devDependencies ?? [])].map(packageOf));
  const uiDeps = new Set((item.registryDependencies ?? []).filter((d) => !d.includes("/")));
  // Satori UI items this one depends on, e.g. "@satoriui/blur-reveal".
  const satoriDeps = new Set(
    (item.registryDependencies ?? []).filter((d) => d.startsWith("@satoriui/")).map((d) => d.slice("@satoriui/".length)),
  );
  for (const dep of satoriDeps) {
    if (!registry.items.some((i) => i.name === dep)) fail(`registryDependencies names @satoriui/${dep}, which is not in registry.json`);
  }
  // Where each of those installs its files, minus the extension.
  const satoriTargets = new Set(
    registry.items
      .filter((i) => satoriDeps.has(i.name))
      .flatMap((i) => i.files.map((f) => (f.target ?? "").replace(/\.(tsx?|jsx?)$/, ""))),
  );
  const shippedTargets = new Set(item.files.map((f) => (f.target ?? "").replace(/\.(tsx?|jsx?)$/, "")));
  const shippedPaths = new Set(item.files.map((f) => path.normalize(f.path)));

  for (const file of item.files) {
    if (!file.path) {
      fail("a file has no path");
      continue;
    }
    if (!file.target) fail(`${file.path}: missing target`);
    if (!exists(file.path)) {
      fail(`${file.path}: file does not exist`);
      continue;
    }
    if (!/\.(tsx?|jsx?)$/.test(file.path)) continue;

    for (const spec of importsOf(read(file.path))) {
      if (spec.startsWith(".")) {
        const base = path.normalize(path.join(path.dirname(file.path), spec));
        const hit = ["", ".ts", ".tsx", "/index.ts", "/index.tsx"].some((ext) => shippedPaths.has(base + ext));
        if (!hit) fail(`${file.path}: imports "${spec}", which is not one of the item's files`);
      } else if (spec.startsWith("@/")) {
        if (PROVIDED_ALIASES.has(spec)) continue;
        const ui = spec.match(/^@\/components\/ui\/([\w-]+)$/);
        if (ui) {
          if (!uiDeps.has(ui[1])) fail(`${file.path}: imports ${spec} but registryDependencies lacks "${ui[1]}"`);
        } else if (satoriTargets.has(spec.replace(/^@\//, ""))) {
          continue;
        } else if (!shippedTargets.has(spec.replace(/^@\//, ""))) {
          fail(`${file.path}: imports ${spec}, which does not ship with the item`);
        }
      } else if (!spec.startsWith("node:")) {
        const pkg = packageOf(spec);
        if (!PROVIDED.has(pkg) && !declared.has(pkg)) fail(`${file.path}: imports "${pkg}" but it is not in dependencies`);
      }
    }
  }

  // The published JSON must be what the source says now.
  const builtPath = `public/r/${item.name}.json`;
  if (!exists(builtPath)) {
    fail(`${builtPath} is missing (run pnpm registry:build)`);
  } else {
    const built = JSON.parse(read(builtPath));
    for (const file of item.files) {
      if (!exists(file.path)) continue;
      const match = (built.files ?? []).find((f) => path.normalize(f.path) === path.normalize(file.path));
      if (!match) fail(`${builtPath} lacks ${file.path} (run pnpm registry:build)`);
      else if (normalise(match.content ?? "") !== normalise(read(file.path)))
        fail(`${builtPath} is out of date for ${file.path} (run pnpm registry:build)`);
    }
    const sameDeps = JSON.stringify(built.dependencies ?? []) === JSON.stringify(item.dependencies ?? []);
    if (!sameDeps) fail(`${builtPath} has stale dependencies (run pnpm registry:build)`);
  }

  if (item.type === "registry:component") {
    if (!navSource.includes(`name: "${item.name}"`)) fail("no sidebar entry in utils/constants.ts, so it has no docs page");
    if (datesSource && !new RegExp(`"${item.name}":\\s*\\{`).test(datesSource))
      fail("no entry in lib/component-dates.ts");
  }
}

if (problems.length) {
  console.error(`Registry check failed (${problems.length} problem${problems.length === 1 ? "" : "s"}):\n`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log(`Registry check passed: ${registry.items.length} items.`);
