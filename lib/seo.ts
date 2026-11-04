import type { Metadata } from "next";
import { getRegistryItem } from "@/lib/registry";
import { COMPONENT_DATES } from "@/lib/component-dates";
import { flattenComponentsNav, GITHUB_URL, SITE_NAME, SITE_URL } from "@/utils/constants";

/**
 * Metadata and structured data for every page, so titles, descriptions,
 * canonical URLs and share images are built one way everywhere.
 */

export const SITE_DESCRIPTION =
  "Animated React components and complete design systems for shadcn/ui, built with Tailwind CSS v4 and Motion. Free, open source, installed with the shadcn CLI.";

/** Share-image URL for a key served by app/og/[key]/route.tsx. */
export const ogImage = (key: string) => `/og/${key}`;

type PageSeo = {
  title: string;
  description: string;
  /** Path from the site root, e.g. "/changelog". */
  path: string;
  /** Share-image key; see app/og/[key]/route.tsx. */
  og: string;
  /** Use the title as is, without the " · Satori UI" suffix. */
  absoluteTitle?: boolean;
};

export function pageMetadata({ title, description, path, og, absoluteTitle }: PageSeo): Metadata {
  const image = { url: ogImage(og), width: 1200, height: 630, alt: title };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      url: path,
      title: absoluteTitle ? title : `${title} · ${SITE_NAME}`,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: absoluteTitle ? title : `${title} · ${SITE_NAME}`,
      description,
      images: [image.url],
    },
  };
}

/** What kind of thing each sidebar group holds, for titles people search for. */
const GROUP_NOUN: Record<string, string> = {
  backgrounds: "React background component",
  showcases: "animated React component",
  ui: "animated React component",
  "text-animations": "React text animation",
  shaders: "React WebGL shader",
};

export function componentSeo(name: string) {
  const item = getRegistryItem(name);
  const nav = flattenComponentsNav().find((n) => n.name === name);
  if (!item || !nav) throw new Error(`No registry item or sidebar entry for "${name}"`);
  const noun = GROUP_NOUN[nav.groupSlug] ?? "animated React component";
  return {
    item,
    nav,
    title: `${nav.title}: ${noun}`,
    description: `${item.description} Free and open source, for shadcn/ui.`,
  };
}

/** For a component docs page: `export const metadata = componentMetadata("flip-clock")`. */
export function componentMetadata(name: string): Metadata {
  const { nav, title, description } = componentSeo(name);
  return pageMetadata({ title, description, path: nav.path, og: name });
}

/* ---------------------------------------------------------------- JSON-LD */

const ORGANIZATION = {
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  sameAs: [GITHUB_URL],
};

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        publisher: { "@id": `${SITE_URL}#organization` },
      },
      { ...ORGANIZATION, "@id": `${SITE_URL}#organization` },
      {
        "@type": "SoftwareSourceCode",
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        url: SITE_URL,
        codeRepository: GITHUB_URL,
        programmingLanguage: ["TypeScript", "React"],
        runtimePlatform: "Web browser",
        license: "https://opensource.org/licenses/MIT",
        isAccessibleForFree: true,
      },
    ],
  };
}

export function componentJsonLd(name: string) {
  const { item, nav, title, description } = componentSeo(name);
  const url = `${SITE_URL}${nav.path}`;
  const dates = COMPONENT_DATES[name];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareSourceCode",
        name: nav.title,
        headline: title,
        description,
        url,
        codeRepository: GITHUB_URL,
        programmingLanguage: ["TypeScript", "React"],
        runtimePlatform: "Web browser",
        license: "https://opensource.org/licenses/MIT",
        isAccessibleForFree: true,
        keywords: ["React", "shadcn/ui", "Tailwind CSS", "Motion", nav.group, ...(item.dependencies ?? [])].join(", "),
        ...(dates && { dateCreated: dates.added, dateModified: dates.updated }),
        image: `${SITE_URL}${ogImage(name)}`,
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
        author: ORGANIZATION,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Components", item: `${SITE_URL}/components` },
          { "@type": "ListItem", position: 2, name: nav.group, item: `${SITE_URL}/components#${nav.groupSlug}` },
          { "@type": "ListItem", position: 3, name: nav.title, item: url },
        ],
      },
    ],
  };
}

/** Serialises JSON-LD for a <script> tag; escapes "<" so content can't close it. */
export const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");
