#!/usr/bin/env node
/**
 * Installs every registry item into a fresh project with the real shadcn CLI,
 * then typechecks that project. This is what a user's first install does, so
 * it catches what the static check cannot: a missing dependency, a broken
 * import path, a file the CLI writes somewhere unexpected.
 *
 *   pnpm registry:build && pnpm registry:install-test
 *
 * Items are served from public/r on a local port, so this tests the JSON that
 * would be deployed, not the live site. Needs network access for npm and for
 * shadcn/ui's own registry (the design systems depend on its components).
 *
 * Pass item names to test only those: pnpm registry:install-test pro-button
 */
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const registry = JSON.parse(fs.readFileSync(path.join(root, "registry.json"), "utf8"));
const only = process.argv.slice(2);
const names = registry.items.map((i) => i.name).filter((n) => only.length === 0 || only.includes(n));
const keep = process.env.KEEP_INSTALL_DIR === "1";

if (names.length === 0) {
  console.error(`No registry items match: ${only.join(", ")}`);
  process.exit(1);
}

// 1. Serve public/r exactly as the site would.
const server = http.createServer((req, res) => {
  const file = path.join(root, "public", decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(path.join(root, "public")) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { "Content-Type": "application/json" });
  fs.createReadStream(file).pipe(res);
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${server.address().port}/r`;

// 2. A minimal shadcn project: Next + React 19 + Tailwind v4 + TypeScript.
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "satoriui-install-"));
const write = (rel, content) => {
  fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
  fs.writeFileSync(path.join(dir, rel), typeof content === "string" ? content : JSON.stringify(content, null, 2));
};
const ownPkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const v = (name) => ownPkg.dependencies?.[name] ?? ownPkg.devDependencies?.[name];

write("package.json", {
  name: "satoriui-install-test",
  private: true,
  dependencies: {
    next: v("next"),
    react: v("react"),
    "react-dom": v("react-dom"),
    clsx: v("clsx"),
    "tailwind-merge": v("tailwind-merge"),
  },
  devDependencies: {
    typescript: v("typescript"),
    "@types/node": v("@types/node"),
    "@types/react": v("@types/react"),
    "@types/react-dom": v("@types/react-dom"),
    tailwindcss: v("tailwindcss"),
    "@tailwindcss/postcss": v("@tailwindcss/postcss"),
  },
});
write("tsconfig.json", {
  compilerOptions: {
    target: "ES2022",
    lib: ["dom", "dom.iterable", "esnext"],
    strict: true,
    noEmit: true,
    skipLibCheck: true,
    module: "esnext",
    moduleResolution: "bundler",
    jsx: "react-jsx",
    isolatedModules: true,
    esModuleInterop: true,
    resolveJsonModule: true,
    paths: { "@/*": ["./*"] },
  },
  include: ["**/*.ts", "**/*.tsx"],
  exclude: ["node_modules"],
});
write("components.json", {
  $schema: "https://ui.shadcn.com/schema.json",
  style: "new-york",
  rsc: true,
  tsx: true,
  tailwind: { config: "", css: "app/globals.css", baseColor: "neutral", cssVariables: true, prefix: "" },
  iconLibrary: "lucide",
  aliases: { components: "@/components", utils: "@/lib/utils", ui: "@/components/ui", lib: "@/lib", hooks: "@/hooks" },
  registries: { "@satoriui": `${base}/{name}.json` },
});
write("app/globals.css", '@import "tailwindcss";\n');
write("postcss.config.mjs", 'export default { plugins: { "@tailwindcss/postcss": {} } };\n');
write(
  "lib/utils.ts",
  'import { clsx, type ClassValue } from "clsx";\nimport { twMerge } from "tailwind-merge";\n\nexport function cn(...inputs: ClassValue[]) {\n  return twMerge(clsx(inputs));\n}\n',
);

const run = (cmd, args, opts = {}) => {
  console.log(`\n$ ${cmd} ${args.join(" ")}`);
  // Async on purpose: this process also serves the registry, so a blocking
  // spawn would leave the CLI waiting on a server that can never answer.
  // stdin is closed so a CLI prompt fails at once instead of hanging CI.
  return new Promise((resolve) => {
    const child = spawn(cmd, args, {
      cwd: dir,
      stdio: ["ignore", "inherit", "inherit"],
      shell: process.platform === "win32",
      timeout: 10 * 60 * 1000,
      ...opts,
    });
    child.on("error", (err) => {
      console.error(err.message);
      resolve(false);
    });
    child.on("close", (code) => resolve(code === 0));
  });
};

let ok = false;
try {
  ok =
    // pnpm, not npm: with npm and React 19 the shadcn CLI stops to ask about
    // peer dependencies. The lockfile it writes tells the CLI to use pnpm.
    (await run("pnpm", ["install", "--reporter=silent"])) &&
    // The repo's own pinned shadcn CLI, so CI and local runs agree.
    (await run(
      process.execPath,
      [path.join(root, "node_modules", "shadcn", "dist", "index.js"), "add", ...names.map((n) => `@satoriui/${n}`), "--yes", "--overwrite", "--cwd", dir],
      // No shell: the repo path may contain spaces.
      { shell: false },
    )) &&
    (await run("pnpm", ["exec", "tsc", "--noEmit", "-p", "."]));

  // Every file the registry lists must have been written where it says.
  if (ok) {
    const missing = registry.items
      .filter((i) => names.includes(i.name))
      .flatMap((i) => i.files.map((f) => f.target))
      // "~/" is shadcn's marker for the project root.
      .filter((t) => t && !fs.existsSync(path.join(dir, t.replace(/^~\//, ""))));
    if (missing.length) {
      ok = false;
      console.error(`\nFiles the CLI did not write:\n${missing.map((m) => `  - ${m}`).join("\n")}`);
    }
  }
} finally {
  server.close();
  if (keep) console.log(`\nProject kept at ${dir}`);
  else fs.rmSync(dir, { recursive: true, force: true });
}

if (!ok) {
  console.error("\nInstall test failed.");
  process.exit(1);
}
console.log(`\nInstall test passed: ${names.length} items installed and typechecked.`);
