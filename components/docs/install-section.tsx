"use client";

import { useState } from "react";
import { Terminal } from "lucide-react";
import { cn } from "@/lib/utils";
import { CodeView } from "./code-view";
import { CopyButton } from "./copy-button";

export type PackageManager = "pnpm" | "npm" | "yarn" | "bun";
export const MANAGERS: PackageManager[] = ["pnpm", "npm", "yarn", "bun"];

const addCommand = (pm: PackageManager, name: string) =>
  ({
    pnpm: `pnpm dlx shadcn@latest add @satoriui/${name}`,
    npm: `npx shadcn@latest add @satoriui/${name}`,
    yarn: `yarn shadcn@latest add @satoriui/${name}`,
    bun: `bunx --bun shadcn@latest add @satoriui/${name}`,
  })[pm];

const installCommand = (pm: PackageManager, deps: string[], dev = false) => {
  const list = deps.join(" ");
  return {
    pnpm: `pnpm add ${dev ? "-D " : ""}${list}`,
    npm: `npm install ${dev ? "-D " : ""}${list}`,
    yarn: `yarn add ${dev ? "-D " : ""}${list}`,
    bun: `bun add ${dev ? "-d " : ""}${list}`,
  }[pm];
};

export function CommandBox({ command }: { command: string }) {
  const [pm, ...rest] = command.split(" ");
  return (
    <div className="flex items-center gap-3 rounded-lg border bg-code px-3 py-2.5">
      <Terminal className="size-4 shrink-0 text-muted-foreground" />
      <code className="thin-scrollbar flex-1 overflow-x-auto whitespace-nowrap font-mono text-[13px]">
        <span className="text-primary">{pm}</span>{" "}
        <span className="text-foreground">{rest.join(" ")}</span>
      </code>
      <CopyButton value={command} />
    </div>
  );
}

type InstallSectionProps = {
  name: string;
  target: string;
  source: string;
  dependencies?: string[];
  devDependencies?: string[];
};

export function InstallSection({
  name,
  target,
  source,
  dependencies = [],
  devDependencies = [],
}: InstallSectionProps) {
  const [mode, setMode] = useState<"cli" | "manual">("cli");
  const [pm, setPm] = useState<PackageManager>("pnpm");

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b">
        <div role="tablist" className="flex gap-5">
          {(
            [
              { id: "cli", label: "CLI" },
              { id: "manual", label: "Manual" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={mode === t.id}
              onClick={() => setMode(t.id)}
              className={cn(
                "-mb-px border-b-2 pb-2.5 text-sm font-medium transition-colors",
                mode === t.id
                  ? "border-foreground text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="flex gap-1 pb-2">
          {MANAGERS.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setPm(m)}
              className={cn(
                "h-7 rounded-md px-2.5 font-mono text-xs transition-colors",
                pm === m
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground",
              )}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {mode === "cli" ? (
        <div className="space-y-3">
          <CommandBox command={addCommand(pm, name)} />
          <p className="text-[13px] text-muted-foreground">
            Adds{" "}
            <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">{target}</code> to
            your project and installs its dependencies.
          </p>
        </div>
      ) : (
        <ol className="space-y-6">
          {(dependencies.length > 0 || devDependencies.length > 0) && (
            <li className="space-y-3">
              <StepHeading n={1} title="Install dependencies" />
              {dependencies.length > 0 && (
                <CommandBox command={installCommand(pm, dependencies)} />
              )}
              {devDependencies.length > 0 && (
                <CommandBox command={installCommand(pm, devDependencies, true)} />
              )}
            </li>
          )}
          <li className="space-y-3">
            <StepHeading
              n={dependencies.length > 0 || devDependencies.length > 0 ? 2 : 1}
              title="Copy the source into your project"
            />
            <CodeView code={source} filename={target} collapsedHeight={360} />
          </li>
          <li className="space-y-3">
            <StepHeading
              n={dependencies.length > 0 || devDependencies.length > 0 ? 3 : 2}
              title="Check the import paths"
            />
            <p className="text-[13px] leading-relaxed text-muted-foreground">
              The component imports <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">cn</code>{" "}
              from <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">@/lib/utils</code>.
              Adjust it if your project uses a different alias.
            </p>
          </li>
        </ol>
      )}
    </div>
  );
}

function StepHeading({ n, title }: { n: number; title: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="inline-flex size-5 items-center justify-center rounded-full border bg-background font-mono text-[11px] text-muted-foreground">
        {n}
      </span>
      <h3 className="text-sm font-medium text-foreground">{title}</h3>
    </div>
  );
}
