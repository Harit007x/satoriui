import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/logo";
import { Icons } from "@/components/icons";
import { GITHUB_URL } from "@/utils/constants";

const GROUPS = [
  {
    label: "Library",
    links: [
      { title: "All components", href: "/components" },
      { title: "Backgrounds", href: "/components#backgrounds" },
      { title: "Text animations", href: "/components#text-animations" },
      { title: "Shaders", href: "/components#shaders" },
      { title: "Design systems", href: "/design-systems" },
    ],
  },
  {
    label: "Resources",
    links: [
      { title: "MCP server", href: "/components/mcp" },
      { title: "llms.txt", href: "/llms.txt" },
      { title: "shadcn registry", href: "/r/registry.json" },
      { title: "SaaS example", href: "/saas" },
    ],
  },
  {
    label: "Project",
    links: [
      { title: "GitHub", href: GITHUB_URL },
      { title: "MIT license", href: `${GITHUB_URL}/blob/main/LICENSE` },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative">
      <div className="mx-auto max-w-6xl border-x border-t border-dashed border-foreground/12">
        {/* Closing call to action */}
        <div className="flex flex-col items-start justify-between gap-8 px-5 py-16 sm:px-10 md:flex-row md:items-end">
          <h2 className="max-w-xl text-3xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-4xl">
            Start with one component.
            <span className="text-muted-foreground"> Keep the ones you love.</span>
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/components"
              className="group inline-flex h-10 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
            >
              Browse components
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-full border bg-background px-5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              <Icons.github className="size-4" />
              Star on GitHub
            </a>
          </div>
        </div>

        {/* Links */}
        <div className="grid gap-10 border-t border-dashed border-foreground/12 px-5 py-12 sm:px-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="space-y-3">
            <Logo />
            <p className="max-w-xs text-[13px] leading-relaxed text-muted-foreground">
              Animated React components and design systems for shadcn/ui, with motion that knows when to
              stop.
            </p>
          </div>
          {GROUPS.map((group) => (
            <div key={group.label}>
              <p className="eyebrow mb-4">{group.label}</p>
              <ul className="space-y-2.5 text-[13px]">
                {group.links.map((link) => (
                  <li key={link.title}>
                    <a href={link.href} className="text-muted-foreground transition-colors hover:text-foreground">
                      {link.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2 border-t border-dashed border-foreground/12 px-5 py-6 text-[12px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p>&copy; {new Date().getFullYear()} Satori UI. Released under the MIT license.</p>
          <p className="font-mono text-[11px]">satoriui.site</p>
        </div>

        {/* Oversized wordmark, cropped by the frame */}
        <div aria-hidden className="relative h-[11vw] max-h-40 overflow-hidden border-t border-dashed border-foreground/12">
          <p className="absolute inset-x-0 top-[6%] select-none text-center text-[19vw] font-semibold leading-none tracking-[-0.06em] text-foreground/[0.05] lg:text-[13.5rem]">
            Satori UI
          </p>
        </div>
      </div>
    </footer>
  );
}
