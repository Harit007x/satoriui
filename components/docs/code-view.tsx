"use client";

import { ReactNode, useMemo, useState } from "react";
import { ChevronDown, FileCode2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { CopyButton } from "./copy-button";

/* ------------------------------------------------------------------ */
/* Tiny TSX tokenizer: enough for readable, theme-aware highlighting   */
/* ------------------------------------------------------------------ */

const KEYWORDS =
  "import|from|export|default|const|let|var|function|return|if|else|for|while|do|new|type|interface|extends|implements|as|async|await|typeof|instanceof|in|of|null|undefined|true|false|class|switch|case|break|continue|throw|try|catch|finally|void|readonly|keyof|satisfies|enum|declare|this|super|yield|delete";

const TOKEN_RE = new RegExp(
  [
    String.raw`(\/\/[^\n]*|\/\*[\s\S]*?\*\/)`, // 1 comment
    String.raw`("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|` +
      "`(?:[^`\\\\]|\\\\[\\s\\S])*`)", // 2 string
    String.raw`(\b(?:${KEYWORDS})\b)`, // 3 keyword
    String.raw`(\b\d+(?:\.\d+)?\b)`, // 4 number
    String.raw`(<\/?[A-Za-z][\w.]*|\/?>)`, // 5 jsx tag
    String.raw`(\b[A-Z][A-Za-z0-9_]*\b)`, // 6 type / component
    String.raw`([A-Za-z_$][\w$]*)(?=\s*\()`, // 7 function call
    String.raw`([A-Za-z_$][\w$-]*)(?==[^=])`, // 8 attribute
  ].join("|"),
  "g",
);

const CLASS_BY_GROUP = ["", "tok-c", "tok-s", "tok-k", "tok-n", "tok-j", "tok-t", "tok-f", "tok-a"];

type Token = { text: string; cls?: string };

function tokenize(code: string): Token[] {
  const tokens: Token[] = [];
  let last = 0;
  TOKEN_RE.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = TOKEN_RE.exec(code))) {
    if (m.index > last) tokens.push({ text: code.slice(last, m.index) });
    const group = m.slice(1).findIndex((g) => g !== undefined) + 1;
    tokens.push({ text: m[0], cls: CLASS_BY_GROUP[group] });
    last = m.index + m[0].length;
    if (m[0].length === 0) TOKEN_RE.lastIndex++;
  }
  if (last < code.length) tokens.push({ text: code.slice(last) });
  return tokens;
}

/** Splits a token stream into per-line React nodes. */
function toLines(tokens: Token[]): ReactNode[][] {
  const lines: ReactNode[][] = [[]];
  let key = 0;
  for (const tok of tokens) {
    const parts = tok.text.split("\n");
    parts.forEach((part, i) => {
      if (i > 0) lines.push([]);
      if (part.length === 0) return;
      lines[lines.length - 1].push(
        tok.cls ? (
          <span key={key++} className={tok.cls}>
            {part}
          </span>
        ) : (
          <span key={key++}>{part}</span>
        ),
      );
    });
  }
  return lines;
}

/* ------------------------------------------------------------------ */

type CodeViewProps = {
  code: string;
  filename?: string;
  language?: string;
  /** Collapsed height in px. Omit for no collapsing. */
  collapsedHeight?: number;
  className?: string;
  showLineNumbers?: boolean;
};

export function CodeView({
  code,
  filename,
  language = "tsx",
  collapsedHeight,
  className,
  showLineNumbers = true,
}: CodeViewProps) {
  const [expanded, setExpanded] = useState(!collapsedHeight);
  const trimmed = code.trimEnd();
  const lines = useMemo(() => toLines(tokenize(trimmed)), [trimmed]);
  const collapsible = Boolean(collapsedHeight) && lines.length > 14;

  return (
    <div
      className={cn(
        "group/code relative overflow-hidden rounded-lg border bg-code text-[13px] leading-6",
        className,
      )}
    >
      {(filename || language) && (
        <div className="flex h-10 items-center justify-between border-b bg-background/60 px-3">
          <div className="flex min-w-0 items-center gap-2 text-xs text-muted-foreground">
            <FileCode2 className="size-3.5 shrink-0" />
            <span className="truncate font-mono">{filename ?? language}</span>
          </div>
          <CopyButton value={trimmed} />
        </div>
      )}

      <div
        className={cn(
          "thin-scrollbar relative overflow-auto transition-[max-height] duration-300",
          !expanded && collapsible && "overflow-hidden",
        )}
        style={{ maxHeight: expanded || !collapsible ? undefined : collapsedHeight }}
      >
        <pre className="flex min-w-max py-3 pr-4 font-mono">
          {showLineNumbers && (
            <div
              aria-hidden
              className="sticky left-0 shrink-0 select-none bg-code pl-3 pr-3 text-right text-muted-foreground/50"
            >
              {lines.map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
          )}
          <code className={cn("block", !showLineNumbers && "pl-4")}>
            {lines.map((nodes, i) => (
              <div key={i} className="min-h-6">
                {nodes}
              </div>
            ))}
          </code>
        </pre>

        {!expanded && collapsible && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-code via-code/90 to-transparent" />
        )}
      </div>

      {collapsible && (
        <div
          className={cn(
            "flex justify-center",
            expanded ? "border-t py-2" : "absolute inset-x-0 bottom-4",
          )}
        >
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex h-8 items-center gap-1.5 rounded-full border bg-background px-3.5 text-xs font-medium text-foreground shadow-sm transition-colors hover:bg-accent"
          >
            {expanded ? "Collapse" : `Expand ${lines.length} lines`}
            <ChevronDown
              className={cn("size-3.5 transition-transform", expanded && "rotate-180")}
            />
          </button>
        </div>
      )}
    </div>
  );
}
