import type { DemoEntry } from "@/design-systems/demos";
import type { DesignSystemManifest } from "@/design-systems/types";
import { readDesignSystemDemo } from "@/lib/design-systems";
import { PreviewFrame } from "./preview-frame";

/**
 * Server component. Renders one design-system demo inside the system's
 * scope with its real source in the Code tab.
 */
export function DsDemo({
  ds,
  demo,
  headingLevel = "h3",
}: {
  ds: DesignSystemManifest;
  demo: DemoEntry;
  headingLevel?: "h2" | "h3";
}) {
  const source = readDesignSystemDemo(ds.slug, demo.file);
  const Heading = headingLevel;

  return (
    <section id={demo.id} className="scroll-mt-24 lg:scroll-mt-10 space-y-4">
      <div className="space-y-1">
        <Heading className="text-lg font-semibold leading-tight tracking-tight text-foreground">
          {demo.title}
        </Heading>
        <p className="max-w-2xl text-[13.5px] leading-relaxed text-muted-foreground">{demo.blurb}</p>
      </div>
      <PreviewFrame
        preview={demo.element}
        source={source}
        filename={`components/${demo.file}`}
        scopeClass={ds.scopeClass}
        compact
      />
    </section>
  );
}
