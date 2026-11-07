/**
 * Every block Satori UI ships. A block is a screen or a section of one,
 * written against the block contract (see design-systems/README.md), so it
 * renders in whichever design system scopes it.
 *
 * Kept free of React so the registry, MCP catalogue and docs can all read it.
 */

export type BlockCategory = "marketing" | "application" | "page";

export type BlockManifest = {
  /** Registry item name and URL segment. */
  name: string;
  title: string;
  description: string;
  category: BlockCategory;
  /** Files under design-systems/blocks/, the block's own file first. */
  files: string[];
  /** The exported component, as a reader would import it. */
  exportName: string;
  /** shadcn/ui primitives the block uses, and @satoriui/* components. */
  registryDependencies: string[];
  /** npm packages beyond React. */
  dependencies: string[];
};

export const BLOCKS: BlockManifest[] = [
  {
    name: "dashboard-01",
    title: "Dashboard",
    description: "An overview screen in an app shell: four KPIs with one emphasised, recent invoices with status tints, and plan usage.",
    category: "application",
    files: ["dashboard-01.tsx", "app-shell.tsx"],
    exportName: "Dashboard01",
    registryDependencies: ["avatar", "badge", "button", "card", "input", "progress", "table"],
    dependencies: ["lucide-react"],
  },
  {
    name: "data-table-01",
    title: "Data table",
    description: "A customers table with status filter tabs, search, row selection with select-all and paging. Works on any rows you pass.",
    category: "application",
    files: ["data-table-01.tsx"],
    exportName: "DataTable01",
    registryDependencies: ["avatar", "badge", "button", "card", "checkbox", "input", "table", "tabs"],
    dependencies: ["lucide-react"],
  },
  {
    name: "settings-01",
    title: "Settings",
    description: "An account settings page: a section list beside profile, notification switches, density radio cards and a danger zone.",
    category: "application",
    files: ["settings-01.tsx"],
    exportName: "Settings01",
    registryDependencies: ["avatar", "button", "card", "input", "label", "radio-group", "separator", "switch", "textarea"],
    dependencies: ["lucide-react"],
  },
  {
    name: "form-01",
    title: "Create form",
    description: "A new-project form with a URL derived from the name, visibility as radio cards, and validation that replaces a hint with its error.",
    category: "application",
    files: ["form-01.tsx"],
    exportName: "Form01",
    registryDependencies: ["button", "card", "checkbox", "input", "label", "radio-group", "textarea"],
    dependencies: ["lucide-react"],
  },
  {
    name: "auth-01",
    title: "Sign in",
    description: "A split sign-in page: email, password and Google on one side, a customer quote on the emphasised surface on the other.",
    category: "page",
    files: ["auth-01.tsx"],
    exportName: "Auth01",
    registryDependencies: ["button", "input", "label", "separator"],
    dependencies: [],
  },
  {
    name: "pricing-01",
    title: "Pricing",
    description: "Three plans with a monthly and yearly switch. The recommended plan takes the one emphasised surface a view gets.",
    category: "page",
    files: ["pricing-01.tsx"],
    exportName: "Pricing01",
    registryDependencies: ["badge", "button", "tabs"],
    dependencies: ["lucide-react"],
  },
  {
    name: "hero-01",
    title: "Hero",
    description: "A landing hero: an announcement, a headline that blurs in, two actions and a line of proof, over a Kinetic Grid drawn in the system's own colours.",
    category: "marketing",
    files: ["hero-01.tsx"],
    exportName: "Hero01",
    registryDependencies: ["badge", "button", "@satoriui/blur-reveal", "@satoriui/kinetic-grid"],
    dependencies: ["lucide-react"],
  },
  {
    name: "logo-cloud-01",
    title: "Logo cloud",
    description: "A strip of four proof points, each a muted icon, a name and one line, split by hairline dividers: backs the page up without competing with it.",
    category: "marketing",
    files: ["logo-cloud-01.tsx"],
    exportName: "LogoCloud01",
    registryDependencies: [],
    dependencies: ["lucide-react"],
  },
  {
    name: "features-01",
    title: "Features",
    description: "Six features on tiles, each an icon, a name and one sentence, under a heading that slides up as it scrolls into view.",
    category: "marketing",
    files: ["features-01.tsx"],
    exportName: "Features01",
    registryDependencies: ["@satoriui/slide-up-reveal"],
    dependencies: ["lucide-react"],
  },
  {
    name: "testimonials-01",
    title: "Testimonials",
    description: "Customer quotes, one featured on the emphasised surface and the rest on tiles beside it, each signed with a name and role.",
    category: "marketing",
    files: ["testimonials-01.tsx"],
    exportName: "Testimonials01",
    registryDependencies: ["avatar"],
    dependencies: [],
  },
  {
    name: "cta-01",
    title: "Call to action",
    description: "The closing call to action on the emphasised surface, with a heading that blurs in as it scrolls into view.",
    category: "marketing",
    files: ["cta-01.tsx"],
    exportName: "Cta01",
    registryDependencies: ["button", "@satoriui/blur-reveal"],
    dependencies: ["lucide-react"],
  },
  {
    name: "footer-01",
    title: "Footer",
    description: "A site footer: brand and tagline, a newsletter sign-up, three columns of links and a row of legal links.",
    category: "marketing",
    files: ["footer-01.tsx"],
    exportName: "Footer01",
    registryDependencies: ["button", "input", "label"],
    dependencies: [],
  },
  {
    name: "empty-state-01",
    title: "Empty states",
    description: "A reusable EmptyState and the three a product needs: first run, no search results and a failed load.",
    category: "page",
    files: ["empty-state-01.tsx"],
    exportName: "EmptyStates01",
    registryDependencies: ["button"],
    dependencies: ["lucide-react"],
  },
];

export function getBlock(name: string): BlockManifest | undefined {
  return BLOCKS.find((b) => b.name === name);
}
