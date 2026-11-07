import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets <ViewTransition> animate between docs pages on navigation
  // (components/docs/page-enter.tsx).
  experimental: {
    viewTransition: true,
  },
  // The /mcp route reads the registry and component sources with fs at
  // request time, which file tracing cannot see. Ship them with the function.
  outputFileTracingIncludes: {
    "/mcp": ["./registry.json", "./packages/**/*.tsx", "./design-systems/**/*.{tsx,css}"],
  },
};

export default nextConfig;
