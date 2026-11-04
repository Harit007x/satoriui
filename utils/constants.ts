import { SideNavbar, SideNavItem } from "./types";

const prefix = "/components";

export const SITE_NAME = "Satori UI";
/** The host the site is served from (the bare domain redirects here). */
export const SITE_URL = "https://www.satoriui.site";
export const GITHUB_URL = "https://github.com/Harit007x/satoriui";
/** Remote MCP endpoint served by app/mcp/route.ts. */
export const MCP_URL = `${SITE_URL}/mcp`;

export const GettingStartedNav: SideNavItem[] = [
  { title: "Introduction", path: prefix },
  { title: "MCP Server", path: `${prefix}/mcp` },
  { title: "Changelog", path: "/changelog" },
];

export const DesignSystemsNav: SideNavItem[] = [
  { title: "Overview", path: "/design-systems" },
  { title: "Cueit", name: "cueit", path: "/design-systems/cueit", badge: "new" },
  { title: "Skita", name: "skita", path: "/design-systems/skita", badge: "new" },
  { title: "Folio", name: "folio", path: "/design-systems/folio", badge: "new" },
  { title: "Blocks", path: "/design-systems/blocks", badge: "new" },
  { title: "Generator", path: "/design-systems/generator", badge: "new" },
];

export const ComponentsNavbar: SideNavbar[] = [
  {
    title: "Backgrounds",
    slug: "backgrounds",
    items: [
      { title: "Kinetic Grid", name: "kinetic-grid", path: `${prefix}/kinetic-grid` },
      { title: "Repelling Grid", name: "repelling-grid", path: `${prefix}/repelling-grid` },
    ],
  },
  {
    title: "Showcases",
    slug: "showcases",
    items: [
      { title: "Keyboard UI", name: "keyboard", path: `${prefix}/keyboard-ui` },
    ],
  },
  {
    title: "UI",
    slug: "ui",
    items: [
      { title: "Scroll Tracker", name: "scroll-tracker", path: `${prefix}/scroll-tracker` },
      { title: "Flip Clock", name: "flip-clock", path: `${prefix}/flip-clock` },
      { title: "Pro Button", name: "pro-button", path: `${prefix}/pro-button` },
      { title: "Cyberpunk Button", name: "cyberpunk-button", path: `${prefix}/cyberpunk-button` },
      { title: "Beacon Badge", name: "beacon-badge", path: `${prefix}/beacon-badge`, badge: "new" },
    ],
  },
  {
    title: "Text Animations",
    slug: "text-animations",
    items: [
      { title: "Typewriter Loop", name: "typewriter-loop", path: `${prefix}/typewriter-loop` },
      { title: "Encoded Reveal", name: "encoded-reveal", path: `${prefix}/encoded-reveal` },
      { title: "Slide Up Reveal", name: "slide-up-reveal", path: `${prefix}/slide-up-reveal` },
      { title: "Blur Reveal", name: "blur-reveal", path: `${prefix}/blur-reveal` },
      { title: "Shimmer Text", name: "shimmer-text", path: `${prefix}/shimmer-text` },
    ],
  },
  {
    title: "Shaders",
    slug: "shaders",
    items: [
      { title: "Fluid Shader", name: "fluid-shader", path: `${prefix}/fluid-shader` },
      { title: "Sphere Shader", name: "sphere-shader", path: `${prefix}/sphere-shader` },
    ],
  },
];

export type FlatNavItem = SideNavItem & { group: string; groupSlug: string };

/** Every component nav entry in sidebar order, with its group attached. */
export function flattenComponentsNav(): FlatNavItem[] {
  return ComponentsNavbar.flatMap((group) =>
    group.items.map((item) => ({
      ...item,
      group: group.title,
      groupSlug: group.slug ?? group.title.toLowerCase().replace(/\s+/g, "-"),
    })),
  );
}

export const COMPONENT_COUNT = flattenComponentsNav().length;
