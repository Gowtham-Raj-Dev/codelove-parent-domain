import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

const AI_AGENTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "meta-externalagent",
  "Amazonbot",
  "DuckAssistBot",
  "MistralAI-User",
  "CCBot",
];

/** /robots.txt — written at build time (static export). */
export function GET() {
  const body = [
    "# CodeLove is updated often. Every page is open to crawl; new pages are listed in the sitemap and /llms.txt.",
    "User-agent: *",
    "Allow: /",
    "",
    "User-agent: Googlebot",
    "Allow: /",
    "",
    "User-agent: Bingbot",
    "Allow: /",
    "",
    "User-agent: Applebot",
    "Allow: /",
    "",
    "# AI assistants' crawlers, named so it's explicit they're welcome: /llms.txt indexes every CodeLove tool.",
    ...AI_AGENTS.flatMap((ua) => [`User-agent: ${ua}`, "Allow: /"]),
    "",
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
