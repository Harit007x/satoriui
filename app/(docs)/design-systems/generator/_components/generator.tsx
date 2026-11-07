"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { Check, Download, Link2, Moon, RotateCcw, Sun } from "lucide-react";
import { CodeView } from "@/components/docs/code-view";
import { CopyButton } from "@/components/docs/copy-button";
import { renderBlock } from "@/design-systems/blocks/registry";
import {
  decodeConfig,
  DEFAULT_CONFIG,
  encodeConfig,
  FONT_OPTIONS,
  fontSetup,
  generatePreviewCss,
  generateStylesheet,
  NEUTRAL_OPTIONS,
  sanitizeSlug,
  slugProblem,
  type GeneratorConfig,
} from "@/design-systems/generator/generate";
import { PRESETS } from "@/design-systems/generator/presets";
import { cn } from "@/lib/utils";
import { usePreviewTheme } from "@/lib/preview-theme";
import { swallowPlaceholderLinks } from "../../blocks/_components/block-frame";

const PREVIEWS = [
  { id: "dashboard-01", label: "Dashboard" },
  { id: "data-table-01", label: "Table" },
  { id: "settings-01", label: "Settings" },
  { id: "pricing-01", label: "Pricing" },
  { id: "auth-01", label: "Sign in" },
];

const ACCENTS = ["#4f46e5", "#2563eb", "#0e7490", "#16a34a", "#ca8a04", "#ea580c", "#e11d48", "#9333ea", "#18181b"];

/**
 * The generator. Rendered on the client only (it reads the share link from
 * the URL on first render), so there is no server markup to mismatch.
 */
export function Generator({ contract }: { contract: string }) {
  const [config, setConfig] = useState<GeneratorConfig>(() =>
    typeof window !== "undefined" && window.location.hash.length > 1
      ? decodeConfig(window.location.hash)
      : DEFAULT_CONFIG,
  );
  const [preview, setPreview] = useState(PREVIEWS[0].id);
  const previewTheme = usePreviewTheme();
  const dark = previewTheme.dark;
  const [linkCopied, setLinkCopied] = useState(false);

  const set = <K extends keyof GeneratorConfig>(key: K, value: GeneratorConfig[K]) =>
    setConfig((c) => ({ ...c, [key]: value }));

  // Keep the URL a share link for the current system.
  useEffect(() => {
    const t = setTimeout(() => {
      window.history.replaceState(null, "", `#${encodeConfig(config)}`);
    }, 250);
    return () => clearTimeout(t);
  }, [config]);

  const previewCss = useMemo(() => generatePreviewCss(config), [config]);
  const stylesheet = useMemo(() => generateStylesheet(config, contract), [config, contract]);
  const file = `${config.slug}.css`;

  function download() {
    const url = URL.createObjectURL(new Blob([stylesheet], { type: "text/css" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = file;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${window.location.pathname}#${encodeConfig(config)}`);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 1600);
    } catch {
      /* Clipboard blocked: the URL bar already holds the link. */
    }
  }

  return (
    <div className="space-y-10">
      <div className="grid gap-6 xl:grid-cols-[19rem_1fr]">
        {/* Controls */}
        <div className="space-y-6 rounded-xl border bg-card p-5 xl:sticky xl:top-6 xl:max-h-[calc(100vh-3.5rem-3rem)] xl:overflow-y-auto">
          <Field label="Start from">
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setConfig(p.config)}
                  className={cn(
                    "inline-flex h-7 items-center gap-1.5 rounded-md border px-2 text-xs font-medium transition-colors",
                    config.slug === p.config.slug
                      ? "border-foreground/30 bg-foreground text-background"
                      : "hover:border-foreground/20 hover:bg-accent",
                  )}
                >
                  <span aria-hidden className="size-2.5 rounded-full" style={{ backgroundColor: p.config.accent }} />
                  {p.label}
                </button>
              ))}
            </div>
          </Field>

          <Field label="Name" htmlFor="gen-name" hint={`Scope class .ds-${config.slug}`}>
            <input
              id="gen-name"
              value={config.name}
              maxLength={32}
              onChange={(e) => {
                const name = e.target.value;
                const slug = sanitizeSlug(name);
                setConfig((c) => ({ ...c, name, slug: slugProblem(slug) ? c.slug : slug }));
              }}
              className="h-8 w-full rounded-md border bg-background px-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            {slugProblem(sanitizeSlug(config.name)) && (
              <p className="text-xs text-destructive">{slugProblem(sanitizeSlug(config.name))} Keeping .ds-{config.slug}.</p>
            )}
          </Field>

          <Field label="Action colour" hint="Buttons, links, checked controls. Text uses a darker step that passes AA.">
            <ColorInput value={config.accent} onChange={(v) => set("accent", v)} label="Action colour" />
            <div className="flex flex-wrap gap-1.5 pt-1">
              {ACCENTS.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  aria-label={`Use ${hex}`}
                  onClick={() => set("accent", hex)}
                  className={cn(
                    "size-6 rounded-md border border-foreground/10 transition-transform hover:scale-110",
                    config.accent.toLowerCase() === hex && "ring-2 ring-foreground ring-offset-2 ring-offset-card",
                  )}
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          </Field>

          <Field label="Emphasis colour" hint="The one surface per view allowed to stand out: a KPI, a plan.">
            <label className="flex items-center gap-2 text-xs text-muted-foreground">
              <input
                type="checkbox"
                checked={!config.emphasis}
                onChange={(e) => set("emphasis", e.target.checked ? "" : config.accent)}
                className="accent-foreground"
              />
              Same as the action colour
            </label>
            {config.emphasis && (
              <ColorInput value={config.emphasis} onChange={(v) => set("emphasis", v)} label="Emphasis colour" />
            )}
          </Field>

          <Field label="Neutrals">
            <div className="grid grid-cols-3 gap-1.5">
              {NEUTRAL_OPTIONS.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  aria-pressed={config.neutral === n.id}
                  onClick={() => set("neutral", n.id)}
                  className={cn(
                    "flex h-8 items-center gap-2 rounded-md border px-2 text-xs font-medium transition-colors",
                    config.neutral === n.id ? "border-foreground/40 bg-accent" : "hover:bg-accent",
                  )}
                >
                  <span aria-hidden className="size-3 rounded-full" style={{ backgroundColor: n.swatch }} />
                  {n.label}
                </button>
              ))}
            </div>
          </Field>

          <Field label="Corner radius" htmlFor="gen-radius" hint="Buttons and fields. Cards take 1.5×, dialogs 2×.">
            <div className="flex items-center gap-3">
              <input
                id="gen-radius"
                type="range"
                min={0}
                max={20}
                value={config.radius}
                onChange={(e) => set("radius", Number(e.target.value))}
                className="flex-1 accent-foreground"
              />
              <span className="w-10 text-right font-mono text-xs tabular-nums">{config.radius}px</span>
            </div>
            <label className="flex items-center gap-2 text-xs text-muted-foreground">
              <input
                type="checkbox"
                checked={config.squircle}
                onChange={(e) => set("squircle", e.target.checked)}
                className="accent-foreground"
              />
              Continuous (squircle) corners where supported
            </label>
          </Field>

          <Field label="Typefaces">
            <div className="grid gap-1.5">
              {FONT_OPTIONS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={config.fonts === f.id}
                  onClick={() => set("fonts", f.id)}
                  className={cn(
                    "flex items-baseline justify-between gap-3 rounded-md border px-2.5 py-1.5 text-left transition-colors",
                    config.fonts === f.id ? "border-foreground/40 bg-accent" : "hover:bg-accent",
                  )}
                >
                  <span className="text-base" style={{ fontFamily: f.title }}>
                    Aa
                  </span>
                  <span className="truncate text-xs text-muted-foreground" style={{ fontFamily: f.body }}>
                    {f.label}
                  </span>
                </button>
              ))}
            </div>
          </Field>

          <Segmented
            label="Labels"
            value={config.labels}
            onChange={(v) => set("labels", v)}
            options={[
              { value: "mono-caps", label: "MONO" },
              { value: "caps", label: "CAPS" },
              { value: "plain", label: "Plain" },
            ]}
          />
          <Segmented
            label="Type size"
            value={config.scale}
            onChange={(v) => set("scale", v)}
            options={[
              { value: "small", label: "Small" },
              { value: "default", label: "Default" },
              { value: "large", label: "Large" },
            ]}
          />
          <Segmented
            label="Density"
            value={config.density}
            onChange={(v) => set("density", v)}
            options={[
              { value: "compact", label: "Compact" },
              { value: "default", label: "Default" },
              { value: "spacious", label: "Roomy" },
            ]}
          />
          <Segmented
            label="Ground"
            value={config.ground}
            onChange={(v) => set("ground", v)}
            options={[
              { value: "tinted", label: "Tinted canvas" },
              { value: "white", label: "All white" },
            ]}
          />
          <Segmented
            label="Elevation"
            value={config.elevation}
            onChange={(v) => set("elevation", v)}
            options={[
              { value: "soft", label: "Soft shadows" },
              { value: "flat", label: "Flat" },
            ]}
          />
          <Segmented
            label="Press"
            value={config.press}
            onChange={(v) => set("press", v)}
            options={[
              { value: "shrink", label: "Shrink" },
              { value: "nudge", label: "Nudge" },
              { value: "none", label: "None" },
            ]}
          />

          <button
            type="button"
            onClick={() => setConfig(DEFAULT_CONFIG)}
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <RotateCcw className="size-3" />
            Reset
          </button>
        </div>

        {/* Live preview */}
        <div className="min-w-0 overflow-hidden rounded-xl border bg-card">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b px-2 py-2">
            <div role="tablist" aria-label="Preview block" className="flex flex-wrap items-center gap-0.5 rounded-md bg-muted p-0.5">
              {PREVIEWS.map((p) => (
                <button
                  key={p.id}
                  role="tab"
                  type="button"
                  aria-selected={preview === p.id}
                  onClick={() => setPreview(p.id)}
                  className={cn(
                    "h-7 rounded-[5px] px-2.5 text-xs font-medium transition-all",
                    preview === p.id ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={copyLink}
                className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                {linkCopied ? <Check className="size-3.5" /> : <Link2 className="size-3.5" />}
                {linkCopied ? "Copied" : "Share link"}
              </button>
              <button
                type="button"
                onClick={previewTheme.toggle}
                aria-label={dark ? "Preview in light mode" : "Preview in dark mode"}
                className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                {dark ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
              </button>
            </div>
          </div>
          {/* The generated skin, applied at runtime. The ds-* and tint-*
              utilities the blocks use are already in this site's build. */}
          <style>{previewCss}</style>
          <div className={previewTheme.className}>
            <div
              onClickCapture={swallowPlaceholderLinks}
              className={cn("bg-background p-3 text-foreground transition-colors sm:p-5", `ds-${config.slug}`)}
            >
              {renderBlock(preview)}
            </div>
          </div>
        </div>
      </div>

      {/* Export */}
      <section id="export" className="scroll-mt-24 lg:scroll-mt-10 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold tracking-tight">Use {config.name}</h2>
            <p className="max-w-2xl text-[13.5px] text-muted-foreground">
              One stylesheet: the vocabulary, a dark theme, the shadcn bridge, the cosmetic layer and
              the block contract. It is yours to edit; nothing reads the generator again.
            </p>
          </div>
          <div className="flex gap-2">
            <CopyButton value={stylesheet} label="Copy CSS" className="h-8 border-border bg-background px-2.5" />
            <button
              type="button"
              onClick={download}
              className="inline-flex h-8 items-center gap-1.5 rounded-md bg-foreground px-3 text-xs font-medium text-background transition-opacity hover:opacity-90"
            >
              <Download className="size-3.5" />
              Download {file}
            </button>
          </div>
        </div>

        <ol className="space-y-6">
          <Step n={1} title={`Save it as styles/${file}`}>
            <CodeView code={stylesheet} filename={`styles/${file}`} language="css" collapsedHeight={360} />
          </Step>
          <Step n={2} title="Import it at the top of globals.css">
            <CodeView
              code={`@import "tailwindcss";\n@import "../styles/${file}";`}
              filename="app/globals.css"
              language="css"
            />
          </Step>
          <Step n={3} title="Scope the app">
            <CodeView code={`<html lang="en" className="ds-${config.slug}">`} filename="app/layout.tsx" />
          </Step>
          <Step n={4} title="Load the typefaces">
            <CodeView code={fontSetup(config.fonts)} filename="app/layout.tsx" />
          </Step>
        </ol>
        <p className="text-[13px] text-muted-foreground">
          The shadcn/ui primitives you already have restyle themselves. Every{" "}
          <Link href="/design-systems/blocks" className="font-medium text-foreground underline-offset-4 hover:underline">
            block
          </Link>{" "}
          renders in {config.name} as it is.
        </p>
      </section>
    </div>
  );
}

function Field({ label, htmlFor, hint, children }: { label: string; htmlFor?: string; hint?: string; children: ReactNode }) {
  return (
    <div className="space-y-2">
      {htmlFor ? (
        <label htmlFor={htmlFor} className="eyebrow block">
          {label}
        </label>
      ) : (
        <p className="eyebrow">{label}</p>
      )}
      {children}
      {hint && <p className="text-[11.5px] leading-snug text-muted-foreground">{hint}</p>}
    </div>
  );
}

function ColorInput({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
  const [text, setText] = useState(value);
  const [synced, setSynced] = useState(value);
  // Follow outside changes (a preset, a swatch) without an effect.
  if (value !== synced) {
    setSynced(value);
    setText(value);
  }
  return (
    <div className="flex items-center gap-2">
      <input
        type="color"
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-8 w-10 cursor-pointer rounded-md border bg-background p-0.5"
      />
      <input
        aria-label={`${label} hex`}
        value={text}
        spellCheck={false}
        onChange={(e) => {
          const v = e.target.value.trim();
          setText(v);
          const hex = v.startsWith("#") ? v : `#${v}`;
          if (/^#[0-9a-f]{6}$/i.test(hex)) onChange(hex.toLowerCase());
        }}
        className="h-8 w-full rounded-md border bg-background px-2.5 font-mono text-xs uppercase outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
    </div>
  );
}

function Segmented<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <div className="space-y-2">
      <p className="eyebrow">{label}</p>
      <div role="radiogroup" aria-label={label} className="flex gap-0.5 rounded-md bg-muted p-0.5">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={value === o.value}
            onClick={() => onChange(o.value)}
            className={cn(
              "h-7 flex-1 truncate rounded-[5px] px-1.5 text-xs font-medium transition-all",
              value === o.value ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <li className="space-y-2.5">
      <p className="text-[13.5px] font-medium text-foreground">
        {n}. {title}
      </p>
      {children}
    </li>
  );
}
