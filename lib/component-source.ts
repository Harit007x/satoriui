import fs from "fs";
import path from "path";

/**
 * Reads the source of a component from `packages/<name>/<name>.tsx` at
 * build/request time, so demo pages never need to duplicate the code as a
 * string literal. Server components only (uses `fs`).
 */
export function getComponentSource(name: string): string {
  const file = path.join(process.cwd(), "packages", name, `${name}.tsx`);
  return fs.readFileSync(file, "utf-8").trimEnd();
}

/**
 * Reads an example from `examples/<name>/<file>.tsx` for the docs, with its
 * package imports pointed at where the shadcn CLI installs each component,
 * so the code shown is the code a reader would paste.
 */
export function getExampleSource(name: string, file: string, targetOf: (pkg: string) => string): string {
  const full = path.join(process.cwd(), "examples", name, `${file}.tsx`);
  return fs
    .readFileSync(full, "utf-8")
    .replace(/@\/packages\/([\w-]+)\/\1/g, (_, pkg: string) => "@/" + targetOf(pkg).replace(/\.tsx?$/, ""))
    .trimEnd();
}
