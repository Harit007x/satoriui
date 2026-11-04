import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(process.cwd(), "design-systems");

/** Reads a file from design-systems/<slug>/ so the docs show real source. */
export function readDesignSystemFile(slug: string, file: string): string {
  return fs.readFileSync(path.join(ROOT, slug, file), "utf8");
}

/**
 * Reads a demo and strips its leading doc comment, which explains the demo
 * to maintainers rather than to the reader of the Code tab.
 */
export function readDesignSystemDemo(slug: string, demo: string): string {
  return readDesignSystemFile(slug, path.join("demos", demo)).replace(/^\/\*\*[\s\S]*?\*\/\s*\n/, "");
}
