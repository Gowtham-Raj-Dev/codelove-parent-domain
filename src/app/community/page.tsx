import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CommunityBoard from "@/components/CommunityBoard";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Community Messages — Feedback, Ideas & Suggestions",
  description:
    "Share feedback, tool suggestions, bug reports, and questions with the CodeLove community and get direct replies.",
  path: "/community",
  // The board loads in the browser, so crawlers see an almost empty page: keep it out of search (and the sitemap).
  index: false,
});

export default function CommunityPage() {
  return (
    <>
      <Navbar />
      <main className="container-px mx-auto max-w-6xl pt-28 pb-20 sm:pt-32">
        <CommunityBoard
          site="codelove.in"
          siteName="CodeLove"
          includeSubdomains
          subtitle="Messages from CodeLove and all CodeLove tools (*.codelove.in) appear here. Suggest new tools, request features, or report bugs."
          topics={["New Tool Idea", "Learning Guides", "Platform Feedback", "Bug Report", "Partnership"]}
          placeholder="What tool or guide should CodeLove build next, or how can we improve?"
          theme="auto"
          accent="#6366f1"
          accentInk="#ffffff"
        />
      </main>
      <Footer />
    </>
  );
}
