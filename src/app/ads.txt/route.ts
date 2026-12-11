import { ADSENSE_CLIENT } from "@/lib/adsense";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    ADSENSE_CLIENT
      ? `google.com, ${ADSENSE_CLIENT.replace(/^ca-/, "")}, DIRECT, f08c47fec0942fa0`
      : "# AdSense publisher ID not configured yet - set ADSENSE_CLIENT in src/lib/adsense.ts",
    "",
    "# GameMonetize.com (voltarc.codelove.in)",
    "subdomain=voltarc.codelove.in",
    "google.com, pub-5519830896693885, DIRECT, f08c47fec0942fa0",
    "google.com, pub-4764333688337558, DIRECT, f08c47fec0942fa0",
  ];

  return new Response(`${lines.join("\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
