import { activeCategories, articles, articlesByCategory, blogs, legalPages, products, type Article } from "@/lib/data";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

/**
 * /sitemap.xml — written at build time (static export).
 *
 * <lastmod> is the day each page's content really changed, not the build day: when every URL says "today" on every
 * deploy, Google stops trusting lastmod and can't tell which pages to crawl again. Guides and blog posts use their
 * own `updated` date; a hub page uses its newest listed item; product and other fixed pages use the dates below.
 * Bump these when you change those pages (a product page, /tools, /about…).
 */
const PRODUCTS_UPDATED = "2026-12-11";
const STATIC_UPDATED: Record<string, string> = {
  "/tools": "2026-12-06",
  "/about": "2026-12-06",
  "/community": "2026-12-06",
  "/contact": "2026-12-06",
  "/resources": "2026-12-06",
};

/** "Dec 8, 2026" / "December 2026" → "2026-12-08"; "" when it can't be read. */
function day(value: string | undefined) {
  const d = new Date(value ?? "");
  if (Number.isNaN(d.getTime())) return "";
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
const articleDay = (a: Article) => day(a.updated) || day(a.published);
const newest = (...dates: string[]) => dates.filter(Boolean).sort().at(-1) ?? PRODUCTS_UPDATED;

export function GET() {
  const guidesDay = newest(...articles.map(articleDay));
  const blogDay = newest(...blogs.map(articleDay));
  const everything = newest(guidesDay, blogDay, PRODUCTS_UPDATED, ...Object.values(STATIC_UPDATED));

  const entries: [string, string][] = [
    ["", everything],
    ["/tools", STATIC_UPDATED["/tools"]],
    ["/about", STATIC_UPDATED["/about"]],
    ["/blog", blogDay],
    ["/community", STATIC_UPDATED["/community"]],
    ["/contact", STATIC_UPDATED["/contact"]],
    ["/learn", guidesDay],
    ["/products", PRODUCTS_UPDATED],
    ["/resources", newest(STATIC_UPDATED["/resources"], guidesDay)],
    ...products.map((p): [string, string] => [`/products/${p.slug}`, PRODUCTS_UPDATED]),
    ...articles.map((a): [string, string] => [`/learn/guide/${a.slug}`, articleDay(a) || guidesDay]),
    ...activeCategories.map((c): [string, string] => [`/learn/${c.slug}`, newest(...articlesByCategory(c.title).map(articleDay))]),
    ...blogs.map((b): [string, string] => [`/blog/${b.slug}`, articleDay(b) || blogDay]),
    ...legalPages.map((l): [string, string] => [`/legal/${l.slug}`, day(l.updated) || everything]),
  ];

  const urls = entries
    .map(([path, lastmod]) => `  <url>\n    <loc>${SITE_URL}${path}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>1.0</priority>\n  </url>`)
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
