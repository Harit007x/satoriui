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
