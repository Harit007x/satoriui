import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Footer from "@/components/footer";
import { SiteTransition } from "@/components/site-transition";
import { SiteHeader } from "@/components/home/site-header";
import { Hero } from "@/components/home/hero";
import { Section, SectionHeading } from "@/components/home/frame";
import { ComponentGallery, type GalleryItem } from "@/components/home/component-gallery";
import { HowItWorks } from "@/components/home/how-it-works";
import { DesignSystemsShowcase } from "@/components/home/design-systems-showcase";
import { McpSection } from "@/components/home/mcp-section";
import { DESIGN_SYSTEMS } from "@/design-systems";
import { getRegistry } from "@/lib/registry";
import { jsonLd, websiteJsonLd } from "@/lib/seo";
import { COMPONENT_COUNT, flattenComponentsNav } from "@/utils/constants";

export default function Home() {
  const descriptions = new Map(getRegistry().items.map((item) => [item.name, item.description ?? ""]));
  const items: GalleryItem[] = flattenComponentsNav().flatMap((nav) =>
    nav.name
      ? [
          {
            name: nav.name,
            title: nav.title,
            path: nav.path,
            group: nav.group,
            groupSlug: nav.groupSlug,
            description: descriptions.get(nav.name) ?? "",
            badge: nav.badge,
          },
        ]
      : [],
  );

  return (
    // Heading into the docs, the home page sinks out as the docs shell rises in.
    <SiteTransition>
      <div className="flex min-h-screen flex-col overflow-x-clip bg-background antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(websiteJsonLd()) }} />
        <SiteHeader />

        <main className="flex-1">
          <Hero componentCount={COMPONENT_COUNT} systemCount={DESIGN_SYSTEMS.length} />

          <div className="mt-20 sm:mt-28">
            <Section id="gallery">
              <SectionHeading
                eyebrow="The library"
                title="Every component,"
                muted="running live."
                description="Nothing on this page is a screenshot. Hover, click and scroll the previews, then copy the install command for the ones you want."
                action={
                  <Link
                    href="/components"
                    className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-foreground"
                  >
                    Read the docs
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                }
              />
              <ComponentGallery items={items} />
            </Section>

            <Section>
              <SectionHeading
                eyebrow="How it works"
                title="Built the shadcn way."
                muted="And it respects reduced motion."
              />
              <HowItWorks />
            </Section>

            <Section id="design-systems">
              <SectionHeading
                eyebrow="Design systems"
                title="A whole look,"
                muted="not just a component."
                description="The shadcn/ui primitives you already use, re-skinned by one scoped stylesheet, plus the few pieces each system adds. Install one and the whole app changes."
                action={
                  <Link
                    href="/design-systems"
                    className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-foreground"
                  >
                    All design systems
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                }
              />
              <DesignSystemsShowcase />
            </Section>

            <Section id="mcp">
              <McpSection />
            </Section>
          </div>
        </main>

        <Footer />
      </div>
    </SiteTransition>
  );
}
