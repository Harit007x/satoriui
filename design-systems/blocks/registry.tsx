/**
 * Maps each block in manifest.ts to its component, for the docs. Kept apart
 * from the manifest so server code that only needs metadata never pulls in
 * React components.
 */
import type { ReactNode } from "react";
import { Auth01 } from "./auth-01";
import { Dashboard01 } from "./dashboard-01";
import { DataTable01 } from "./data-table-01";
import { EmptyStates01 } from "./empty-state-01";
import { Form01 } from "./form-01";
import { Pricing01 } from "./pricing-01";
import { Settings01 } from "./settings-01";

const BLOCK_ELEMENTS: Record<string, () => ReactNode> = {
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
