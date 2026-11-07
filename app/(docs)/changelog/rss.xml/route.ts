import { CHANGELOG, entryId } from "@/lib/changelog";
import { SITE_URL } from "@/utils/constants";

// Built once at deploy time from lib/changelog.ts.
export const dynamic = "force-static";

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const KIND = { new: "New", improved: "Improved", changed: "Changed", fixed: "Fixed", removed: "Removed" } as const;

export function GET() {
  const pubDate = (iso: string) => new Date(`${iso}T12:00:00Z`).toUTCString();

  const items = CHANGELOG.map((entry) => {
    const link = `${SITE_URL}/changelog#${entryId(entry)}`;
    const body = [
      `<p>${escape(entry.summary)}</p>`,
      "<ul>",
      ...entry.changes.map((c) => `<li><strong>${KIND[c.kind]}:</strong> ${escape(c.text)}</li>`),
      "</ul>",
    ].join("");
    return `    <item>
      <title>${escape(entry.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${pubDate(entry.date)}</pubDate>
      <description>${escape(body)}</description>
    </item>`;
  }).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Satori UI changelog</title>
    <link>${SITE_URL}/changelog</link>
    <description>New components, improvements and fixes in Satori UI.</description>
    <language>en</language>
    <lastBuildDate>${pubDate(CHANGELOG[0].date)}</lastBuildDate>
    <atom:link href="${SITE_URL}/changelog/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
