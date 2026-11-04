import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "SaaS landing page example",
  description:
    "An example SaaS landing page built with Satori UI components: animated text, interactive backgrounds and call-to-action buttons.",
  path: "/saas",
  og: "home",
});

export default function SaasLayout({ children }: { children: React.ReactNode }) {
  return children;
}
