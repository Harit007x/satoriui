import type { PropsDoc } from "@/lib/component-props";

/**
 * The props of one component, read from its source (see lib/component-props).
 * A list of rows rather than a <table>: union types and descriptions are long,
 * and rows reflow to a single column on a phone without sideways scrolling.
 */
export function PropsTable({ doc }: { doc: PropsDoc }) {
  return (
    <div className="space-y-3">
      <dl className="divide-y overflow-hidden rounded-xl border bg-card">
        {doc.props.map((prop) => (
          <div
            key={prop.name}
            className="grid gap-x-6 gap-y-2 px-4 py-4 sm:grid-cols-[minmax(0,10.5rem)_minmax(0,1fr)] sm:px-5"
          >
            <dt className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <code className="break-all font-mono text-[13px] font-medium text-foreground">{prop.name}</code>
              {prop.required && (
                <span className="font-mono text-[10.5px] uppercase tracking-wider text-red">required</span>
              )}
            </dt>
            <dd className="min-w-0 space-y-2.5">
              {prop.description && (
                <p className="text-[13.5px] leading-relaxed text-muted-foreground">
                  <InlineCode text={prop.description} />
                </p>
              )}
              <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1.5 text-[12px]">
                <TypeValue type={prop.type} />
                {prop.defaultValue !== undefined && (
                  <span className="inline-flex min-w-0 items-baseline gap-1.5">
                    <span className="text-muted-foreground/70">Default</span>
                    <code className="break-all font-mono text-foreground/90">{prop.defaultValue}</code>
                  </span>
                )}
              </div>
            </dd>
          </div>
        ))}
      </dl>
      {doc.inherits.map((inh) => (
        <p key={inh.label} className="text-[13px] leading-relaxed text-muted-foreground">
          Also takes every <Code>{inh.label}</Code> prop
          {inh.omitted.length > 0 ? (
            <>
              {" "}except{" "}
              {inh.omitted.map((o, i) => (
                <span key={o}>
                  {i > 0 && (i === inh.omitted.length - 1 ? " and " : ", ")}
                  <Code>{o}</Code>
                </span>
              ))}
            </>
          ) : (
            <>
              , such as <Code>className</Code>, <Code>style</Code> and event handlers
            </>
          )}
          .
        </p>
      ))}
    </div>
  );
}

/** A union of string literals becomes one chip per option; anything else stays as written. */
function TypeValue({ type }: { type: string }) {
  const options = type.split(" | ");
  const literals = options.length > 1 && options.every((o) => /^("[^"]*"|\d+|true|false)$/.test(o));
  return (
    <span className="inline-flex min-w-0 flex-wrap items-baseline gap-1.5">
      <span className="text-muted-foreground/70">Type</span>
      {literals ? (
        options.map((o) => (
          <code key={o} className="rounded border bg-muted/50 px-1 py-px font-mono text-foreground/90">
            {o}
          </code>
        ))
      ) : (
        <code className="break-all font-mono text-foreground/90">{type}</code>
      )}
    </span>
  );
}

function Code({ children }: { children: React.ReactNode }) {
  return <code className="rounded bg-muted px-1 py-0.5 font-mono text-[12px] text-foreground">{children}</code>;
}

/** Renders `backticked` spans in a JSDoc description as code. */
function InlineCode({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("`") && part.endsWith("`") ? <Code key={i}>{part.slice(1, -1)}</Code> : part,
      )}
    </>
  );
}
