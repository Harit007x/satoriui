#!/usr/bin/env node
/**
 * Checks that every design system ships the same block contract.
 *
 * Blocks render in any system because each system's stylesheet carries an
 * identical copy of the ds-* utilities between the <block-contract> markers
 * and sets the --ds-* variables those utilities read. Tailwind compiles every
 * system into one build here, so two copies that drift would silently fight.
 *
 * It also checks that every variable the contract reads is set by each
 * system (a missing one falls back to shadcn's token, which is legal but
 * almost always an oversight), and that no system slug collides with a
 * contract utility name (`.ds-title` cannot be both).
 *
 *   node design-systems/check-contract.mjs
 *   node design-systems/check-contract.mjs --sync cueit   copy cueit's contract to every system
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const START = "/* <block-contract>";
const END = "/* </block-contract>";

/** Variables the contract may read without each system setting them. */
const OPTIONAL = new Set(["--ds-dur-hover", "--ds-title-case"]);

const systems = fs
  .readdirSync(ROOT, { withFileTypes: true })
  .filter((d) => d.isDirectory() && fs.existsSync(path.join(ROOT, d.name, `${d.name}.css`)))
  .map((d) => d.name);

const extract = (css) => {
  const start = css.indexOf(START);
  const end = css.indexOf(END);
  return start === -1 || end === -1 ? null : { start, stop: css.indexOf("\n", end) };
};
const file = (slug) => path.join(ROOT, slug, `${slug}.css`);
const read = (slug) => fs.readFileSync(file(slug), "utf8");

const syncFrom = process.argv.includes("--sync") ? process.argv[process.argv.indexOf("--sync") + 1] : null;
if (syncFrom) {
  const source = read(syncFrom);
  const at = extract(source);
  if (!at) throw new Error(`${syncFrom} has no <block-contract> section`);
  const contract = source.slice(at.start, at.stop);
  for (const slug of systems) {
    if (slug === syncFrom) continue;
    const css = read(slug);
    const to = extract(css);
    // A new system without the section gets it appended.
    const next = to ? css.slice(0, to.start) + contract + css.slice(to.stop) : `${css.trimEnd()}\n\n${contract}\n`;
    fs.writeFileSync(file(slug), next);
    console.log(`synced ${slug} from ${syncFrom}`);
  }
}

const problems = [];
let reference = null;

for (const slug of systems) {
  const css = fs.readFileSync(path.join(ROOT, slug, `${slug}.css`), "utf8");
  const start = css.indexOf(START);
  const end = css.indexOf(END);
  if (start === -1 || end === -1) {
    problems.push(`${slug}: no <block-contract> section`);
    continue;
  }
  const contract = css.slice(start, css.indexOf("\n", end));

  if (!reference) {
    reference = { slug, contract };
  } else if (contract !== reference.contract) {
    const a = reference.contract.split("\n");
    const b = contract.split("\n");
    const line = a.findIndex((l, i) => l !== b[i]);
    problems.push(
      `${slug}: contract differs from ${reference.slug} at contract line ${line + 1}\n` +
        `    ${reference.slug}: ${a[line] ?? "(end)"}\n    ${slug}: ${b[line] ?? "(end)"}`,
    );
  }

  const read = new Set([...contract.matchAll(/var\((--ds-[a-z0-9-]+)/g)].map((m) => m[1]));
  const outside = css.slice(0, start) + css.slice(css.indexOf("\n", end));
  for (const name of read) {
    if (OPTIONAL.has(name)) continue;
    if (!new RegExp(`${name}\\s*:`).test(outside)) problems.push(`${slug}: never sets ${name}`);
  }

  const utilities = [...contract.matchAll(/@utility\s+([a-z0-9-]+)/g)].map((m) => m[1]);
  if (utilities.includes(`ds-${slug}`)) {
    problems.push(`${slug}: scope class .ds-${slug} collides with a contract utility`);
  }
}

if (problems.length) {
  console.error(`Block contract: ${problems.length} problem(s)\n`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log(`Block contract: ${systems.length} systems agree (${systems.join(", ")}).`);
