import { articles, blogs, products } from "@/lib/data";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

/** Full CodeLove ecosystem Markdown reference for AI assistants and agents. */
export function GET() {
  const lines = [
    `# CodeLove (${SITE_URL}) — Full AI Reference`,
    "",
    "> Free, zero-paywall browser tools, AI studios, 3D model/HDRI/PBR/icon libraries, creator platforms, browser games, and Android APKs built by Gowtham at CodeLove.",
    "",
    `Overview: ${SITE_URL}/llms.txt · Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
    `## All CodeLove Products (${products.length})`,
    ...products.flatMap((p) => [
      `### ${p.name} (${p.url}) — ${p.tagline}`,
      p.description,
      `Features: ${p.features.join(" · ")}`,
      `Product Page: ${SITE_URL}/products/${p.slug}/`,
      "",
    ]),
    `## Learning Center Guides (${articles.length})`,
    ...articles.map((a) => `- [${a.title}](${SITE_URL}/learn/guide/${a.slug}/) (${a.category} · ${a.readingTime}): ${a.excerpt}`),
    "",
    `## Blog Updates (${blogs.length})`,
    ...blogs.map((b) => `- [${b.title}](${SITE_URL}/blog/${b.slug}/) (${b.category}): ${b.excerpt}`),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
