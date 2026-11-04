import type { MetadataRoute } from "next";
import { SITE_URL } from "@/utils/constants";

/**
 * /robots.txt. Everything is open to search engines and AI crawlers alike:
 * being found and cited by assistants is the point. /mcp is an API endpoint,
 * not a page.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/mcp"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
