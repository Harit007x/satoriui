import type { DesignSystemManifest } from "@/design-systems/types";
import { cn } from "@/lib/utils";

/* The sheet's own chrome uses docs styles, so it works for any system. Only
   the specimens (swatch fills, type samples, corners, shadows) read the
   system's tokens, inside its scope class. */
const label = "font-mono text-[10.5px] font-medium uppercase tracking-wider text-muted-foreground";
const value = "font-mono text-[11px] tabular-nums";

/**
 * The token sheets: colour, type, shape and elevation, each rendered inside
 * the system's own scope so the swatches are the real values in both themes.
 */
export function DsFoundations({ ds }: { ds: DesignSystemManifest }) {
  return (
    <div className="space-y-12">
      <Block id="colour" title="Colour" blurb={ds.foundationNotes.colour}>
        <div className={cn(ds.scopeClass, "grid gap-6 rounded-xl border bg-background p-5 sm:grid-cols-2")}>
          {ds.colors.map((group) => (
            <div key={group.group} className="space-y-2.5">
              <p className={label}>{group.group}</p>
              <ul className="space-y-2">
                {group.swatches.map((swatch) => (
                  <li key={swatch.name} className="flex items-center gap-3">
                    <span
                      aria-hidden
                      className="size-9 shrink-0 rounded-lg border border-foreground/10"
                      style={{ backgroundColor: `var(${swatch.token})` }}
                    />
                    <span className="min-w-0">
                      <span className="block text-[13px] font-medium leading-snug text-foreground">
                        {swatch.name}
                      </span>
                      <span className="block truncate text-[12px] leading-snug text-muted-foreground">
                        {swatch.usage}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Block>

      <Block id="type" title="Type" blurb={ds.foundationNotes.type}>
        <div className={cn(ds.scopeClass, "divide-y rounded-xl border bg-background px-5")}>
          {ds.typeScale.map((step) => (
            <div key={step.name} className="flex items-baseline justify-between gap-6 py-3.5">
              <span className={cn(step.className, "truncate text-foreground")}>The quick brown fox</span>
              <span className="shrink-0 text-right">
                <span className={cn(value, "block text-foreground")}>{step.name}</span>
                <span className={cn(value, "block text-muted-foreground")}>{step.spec}</span>
              </span>
            </div>
          ))}
        </div>
        <div className={cn(ds.scopeClass, "mt-4 grid gap-3 rounded-xl border bg-background p-5 sm:grid-cols-2")}>
          {ds.fonts.map((font) => (
            <div key={font.role} className="space-y-1">
              <p className={label}>{font.role}</p>
              <p className={cn("text-lg font-medium text-foreground", font.className)}>{font.family}</p>
              <p className="text-[12px] leading-snug text-muted-foreground">{font.note}</p>
            </div>
          ))}
        </div>
      </Block>

      <Block id="shape" title="Shape and elevation" blurb={ds.foundationNotes.shape}>
        <div className={cn(ds.scopeClass, "grid gap-6 rounded-xl border bg-background p-5 lg:grid-cols-2")}>
          <div className="space-y-3">
            <p className={label}>Radii</p>
            <div className="flex flex-wrap items-end gap-4">
              {ds.radii.map((r) => (
                <div key={r.name} className="flex flex-col items-center gap-2">
                  <span
                    aria-hidden
                    className={cn(r.className, "block size-14 border border-foreground/15 bg-card")}
                  />
                  <span className={cn(value, "text-foreground")}>{r.name}</span>
                  <span className={cn(value, "text-muted-foreground")}>{r.px}px</span>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <p className={label}>Elevation</p>
            <div
              className="grid gap-3"
              style={{ gridTemplateColumns: `repeat(${ds.elevation.length}, minmax(0, 1fr))` }}
            >
              {ds.elevation.map((e) => (
                <div key={e.name} className="flex flex-col items-center gap-2">
                  <span
                    aria-hidden
                    className="block aspect-square w-full rounded-lg bg-card"
                    style={{ boxShadow: `var(${e.token})` }}
                  />
                  <span className={cn(value, "text-foreground")}>{e.name}</span>
                </div>
              ))}
            </div>
            <ul className="space-y-1 text-[12px] leading-snug text-muted-foreground">
              {ds.elevation.map((e) => (
                <li key={e.name}>
                  <span className={cn(value, "mr-2 text-foreground")}>{e.name}</span>
                  {e.usage}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Block>
    </div>
  );
}

function Block({
  id,
  title,
  blurb,
  children,
}: {
  id: string;
  title: string;
  blurb: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 lg:scroll-mt-10 space-y-4">
      <div className="space-y-1">
        <h3 className="text-lg font-semibold leading-tight tracking-tight text-foreground">{title}</h3>
        <p className="max-w-2xl text-[13.5px] leading-relaxed text-muted-foreground">{blurb}</p>
      </div>
      {children}
    </section>
  );
}
