import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { readDesignSystemFile } from "@/lib/design-systems";
import { GeneratorLoader } from "./_components/generator-loader";
import { DocsPage } from "@/components/docs/docs-page";

export const metadata: Metadata = {
  title: "Design system generator",
  description:
    "Pick a colour, corners, typefaces and density, and get a complete shadcn/ui design system: one scoped stylesheet with a dark theme, a cosmetic layer and support for every Satori UI block.",
};

/**
 * The shared block contract, copied from a shipped system so a generated
 * stylesheet carries it byte for byte. design-systems/check-contract.mjs
 * keeps every shipped copy identical, so any one will do.
 */
function readContract(): string {
  const css = readDesignSystemFile("cueit", "cueit.css");
  const start = css.indexOf("/* <block-contract>");
  const end = css.indexOf("\n", css.indexOf("/* </block-contract>"));
  return css.slice(start, end);
}

export default function GeneratorPage() {
  return (
    <DocsPage width="full">
      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-[12.5px] text-muted-foreground">
        <Link href="/design-systems" className="transition-colors hover:text-foreground">
          Design systems
        </Link>
        <ChevronRight className="size-3" />
        <span className="text-foreground">Generator</span>
      </nav>
      <header className="mb-8 space-y-3">
        <h1 className="text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
          Design system generator
        </h1>
        <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          A handful of decisions in, a whole system out. The result is the same kind of stylesheet as
          Cueit and Skita: it re-skins the shadcn/ui components you already have, ships a dark theme,
          and every block renders in it. Colours are worked out in OKLCH, and text colours are stepped
          until they pass WCAG AA.
        </p>
      </header>
      <GeneratorLoader contract={readContract()} />
    </DocsPage>
  );
}
