import type { MetadataRoute } from "next";
import { CHANGELOG } from "@/lib/changelog";
import { COMPONENT_DATES } from "@/lib/component-dates";
import { DESIGN_SYSTEMS } from "@/design-systems";
import { BLOCKS } from "@/design-systems/blocks/manifest";
import { flattenComponentsNav, SITE_URL } from "@/utils/constants";

/** /sitemap.xml: every public page, with real last-changed dates where known. */
export default function sitemap(): MetadataRoute.Sitemap {
  const latest = CHANGELOG[0].date;
  const page = (path: string, lastModified: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: "weekly",
    priority,
  });

  return [
    page("/", latest, 1),
    page("/components", latest, 0.9),
    page("/design-systems", latest, 0.9),
    ...DESIGN_SYSTEMS.map((ds) => page(`/design-systems/${ds.slug}`, latest, 0.8)),
    page("/design-systems/blocks", latest, 0.7),
    ...BLOCKS.map((b) => page(`/design-systems/blocks/${b.name}`, latest, 0.6)),
    page("/design-systems/generator", latest, 0.7),
    ...flattenComponentsNav().map((n) => page(n.path, (n.name && COMPONENT_DATES[n.name]?.updated) || latest, 0.8)),
    page("/components/mcp", latest, 0.6),
    page("/changelog", latest, 0.5),
  ];
}
