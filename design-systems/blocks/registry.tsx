/**
 * Maps each block in manifest.ts to its component, for the docs. Kept apart
 * from the manifest so server code that only needs metadata never pulls in
 * React components.
 */
import type { ReactNode } from "react";
import { Auth01 } from "./auth-01";
import { Cta01 } from "./cta-01";
import { Dashboard01 } from "./dashboard-01";
import { DataTable01 } from "./data-table-01";
import { EmptyStates01 } from "./empty-state-01";
import { Features01 } from "./features-01";
import { Footer01 } from "./footer-01";
import { Form01 } from "./form-01";
import { Hero01 } from "./hero-01";
import { LogoCloud01 } from "./logo-cloud-01";
import { Pricing01 } from "./pricing-01";
import { Settings01 } from "./settings-01";
import { Testimonials01 } from "./testimonials-01";

const BLOCK_ELEMENTS: Record<string, () => ReactNode> = {
  "hero-01": () => <Hero01 />,
  "logo-cloud-01": () => <LogoCloud01 />,
  "features-01": () => <Features01 />,
  "testimonials-01": () => <Testimonials01 />,
  "cta-01": () => <Cta01 />,
  "footer-01": () => <Footer01 />,
  "dashboard-01": () => <Dashboard01 />,
  "data-table-01": () => <DataTable01 />,
  "settings-01": () => <Settings01 />,
  "form-01": () => <Form01 />,
  "auth-01": () => <Auth01 />,
  "pricing-01": () => <Pricing01 />,
  "empty-state-01": () => <EmptyStates01 />,
};

/** The block rendered with its sample data, or null for an unknown name. */
export function renderBlock(name: string): ReactNode {
  return BLOCK_ELEMENTS[name]?.() ?? null;
}

export function hasBlock(name: string): boolean {
  return name in BLOCK_ELEMENTS;
}
