"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, products, type Product } from "@/lib/data";
import Icon, { type IconName } from "./Icon";
import ProductLogo from "./ProductLogo";
import { TOOLS_META } from "./QuickToolsWorkbench";

type MenuKey = "tools" | "apps" | null;

type AppGroup = {
  title: string;
  icon: IconName;
  slugs: string[];
};

const APP_GROUPS: AppGroup[] = [
  {
    title: "Video & Audio",
    icon: "film",
    slugs: ["videocut", "videomaker", "noiseremover", "videotogif", "videotoimages", "satisfying-video-maker"],
  },
  {
    title: "Creator & Web",
    icon: "layout",
    slugs: ["linkinbio", "minisites", "utubeflow", "webly", "iloveconvert"],
  },
  {
    title: "3D & Games",
    icon: "box",
    slugs: ["models", "games", "voltarc", "javaplay", "apps"],
  },
];

/** The newest product, shown as the featured card in the Studio Apps menu. */
const FEATURED_SLUG = "noiseremover";

/** Only the latest launches get a "New" badge in the menu, so the badge still means something. */
const RECENT_SLUGS = new Set(["noiseremover", "minisites"]);

function getHost(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

/** The groups above, plus a "More" group for any product not listed in one, so a new product is never left out. */
function appGroups(bySlug: Map<string, Product>) {
  const listed = new Set(APP_GROUPS.flatMap((g) => g.slugs));
  const rest = products.filter((p) => !listed.has(p.slug)).map((p) => p.slug);
  const groups = rest.length ? [...APP_GROUPS, { title: "More", icon: "sparkles" as IconName, slugs: rest }] : APP_GROUPS;
  return groups.map((g) => ({
    ...g,
    list: g.slugs.map((s) => bySlug.get(s)).filter((p): p is Product => Boolean(p)),
  }));
}

function AppRow({ app, onPick }: { app: Product; onPick: () => void }) {
  const isNew = RECENT_SLUGS.has(app.slug);
  return (
    <a
      href={app.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onPick}
      className="group flex items-center gap-3 rounded-xl px-2.5 py-2 transition hover:bg-slate-100 dark:hover:bg-white/[0.05]"
    >
      <ProductLogo product={app} size={34} className="shrink-0 transition-transform duration-200 group-hover:scale-105" />
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5 text-[13px] font-semibold text-slate-900 dark:text-white">
          <span className="truncate">{app.name}</span>
          {isNew && (
            <span className="shrink-0 rounded-full bg-primary/12 px-1.5 py-px text-[9px] font-bold uppercase tracking-wide text-primary">
              New
            </span>
          )}
        </span>
        <span className="block truncate text-[11.5px] text-slate-500 dark:text-slate-400">{app.tagline}</span>
      </span>
      <Icon
        name="arrowUpRight"
        size={13}
        className="shrink-0 -translate-x-1 text-slate-400 opacity-0 transition group-hover:translate-x-0 group-hover:text-primary group-hover:opacity-100"
      />
    </a>
  );
}

export function DesktopNavMenus() {
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const bySlug = new Map(products.map((p) => [p.slug, p]));

  useEffect(() => {
    if (!openMenu) return;
    const onPointerDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [openMenu]);

  const secondaryLinks = navLinks.filter(
    (l) => l.href !== "/tools" && l.href !== "/products"
  );

  return (
    <div ref={wrapRef} className="relative flex items-center gap-1">
      {/* Tools Dropdown */}
      <div className="relative">
        <button
          type="button"
          aria-expanded={openMenu === "tools"}
          onClick={() => setOpenMenu((m) => (m === "tools" ? null : "tools"))}
          className={`cursor-pointer inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition ${
            openMenu === "tools" || pathname?.startsWith("/tools")
              ? "bg-[var(--surface)] text-[var(--text)]"
              : "text-[var(--text-muted)] hover:bg-[var(--surface)] hover:text-[var(--text)]"
          }`}
        >
          <span>Tools</span>
          <Icon
            name="chevronDown"
            size={14}
            className={`transition-transform duration-150 ${
              openMenu === "tools" ? "rotate-180 text-primary" : "opacity-70"
            }`}
          />
        </button>

        {openMenu === "tools" && (
          <div className="absolute left-0 top-full z-50 mt-3 w-[540px] rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl dark:border-white/15 dark:bg-[#0d121d]">
            <div className="mb-3 flex items-center justify-between border-b border-slate-200/80 pb-2.5 dark:border-white/10">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-primary">
                  Browser-Local Utilities (8)
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Zero file uploads — everything runs in your browser
                </p>
              </div>
              <Link
                href="/tools"
                onClick={() => setOpenMenu(null)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                Open Workbench <Icon name="arrowRight" size={13} />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {TOOLS_META.map((tool) => (
                <Link
                  key={tool.id}
                  href={tool.id === "image" ? "/tools" : `/tools?tab=${tool.id}`}
                  onClick={() => setOpenMenu(null)}
                  className="flex items-start gap-2.5 rounded-xl p-2.5 transition hover:bg-slate-100 dark:hover:bg-white/[0.06]"
                >
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                    <Icon name={tool.icon} size={15} />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-xs font-semibold text-slate-900 dark:text-white">
                      {tool.label}
                    </span>
                    <span className="block truncate text-[11px] text-slate-500 dark:text-slate-400">
                      {tool.badge}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Studio Apps mega menu (positioned against the whole nav row, so it can sit centred under it) */}
      <div>
        <button
          type="button"
          aria-expanded={openMenu === "apps"}
          onClick={() => setOpenMenu((m) => (m === "apps" ? null : "apps"))}
          className={`cursor-pointer inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition ${
            openMenu === "apps" || pathname?.startsWith("/products")
              ? "bg-[var(--surface)] text-[var(--text)]"
              : "text-[var(--text-muted)] hover:bg-[var(--surface)] hover:text-[var(--text)]"
          }`}
        >
          <span>Studio Apps</span>
          <Icon
            name="chevronDown"
            size={14}
            className={`transition-transform duration-150 ${
              openMenu === "apps" ? "rotate-180 text-primary" : "opacity-70"
            }`}
          />
        </button>

        {openMenu === "apps" && (() => {
          const groups = appGroups(bySlug);
          const featured = bySlug.get(FEATURED_SLUG) ?? products[products.length - 1];
          const close = () => setOpenMenu(null);
          return (
            <div className="absolute left-1/2 top-full z-50 mt-3 w-[1000px] max-w-[calc(100vw-2rem)] -translate-x-1/2 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_80px_-20px_rgba(15,23,42,0.35)] dark:border-white/10 dark:bg-[#0b1019] dark:shadow-[0_24px_80px_-20px_rgba(0,0,0,0.8)]">
              <div className="flex">
                {/* App groups */}
                <div className="min-w-0 flex-1 p-5">
                  <div className="mb-4 flex items-end justify-between gap-4 px-2.5">
                    <div>
                      <p className="text-base font-semibold tracking-tight text-slate-900 dark:text-white">
                        CodeLove Studio Apps
                        <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 align-middle text-[11px] font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-300">
                          {products.length}
                        </span>
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        Free tools, each on its own subdomain. Most run in your browser with nothing uploaded.
                      </p>
                    </div>
                    <Link
                      href="/products"
                      onClick={close}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-primary hover:text-primary dark:border-white/10 dark:text-slate-200"
                    >
                      All apps <Icon name="arrowRight" size={12} />
                    </Link>
                  </div>

                  <div className={`grid gap-x-3 gap-y-4 ${groups.length > 3 ? "grid-cols-4" : "grid-cols-3"}`}>
                    {groups.map((group) => (
                      <div key={group.title} className="min-w-0">
                        <p className="mb-1 flex items-center gap-1.5 px-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400 dark:text-slate-500">
                          <Icon name={group.icon} size={12} />
                          {group.title}
                        </p>
                        <div className="space-y-0.5">
                          {group.list.map((app) => (
                            <AppRow key={app.slug} app={app} onPick={close} />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Featured: the newest app */}
                {featured && (
                  <div className="hidden w-[250px] shrink-0 flex-col border-l border-slate-200 bg-slate-50 p-5 xl:flex dark:border-white/10 dark:bg-white/[0.025]">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">Newest</p>
                    <Link
                      href={`/products/${featured.slug}`}
                      onClick={close}
                      className="group mt-3 block overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-white/5"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={featured.cardImage ?? featured.image}
                        alt={`${featured.name} screenshot`}
                        width={1280}
                        height={800}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </Link>
                    <div className="mt-3 flex items-center gap-2.5">
                      <ProductLogo product={featured} size={30} className="shrink-0" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{featured.name}</p>
                        <p className="truncate text-[11.5px] text-slate-500 dark:text-slate-400">{featured.tagline}</p>
                      </div>
                    </div>
                    <p className="mt-2.5 line-clamp-5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {featured.description}
                    </p>
                    <div className="mt-auto flex gap-2 pt-4">
                      <a
                        href={featured.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={close}
                        className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-primary px-3 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                      >
                        {featured.cta ?? "Open tool"} <Icon name="arrowUpRight" size={12} />
                      </a>
                      <Link
                        href={`/products/${featured.slug}`}
                        onClick={close}
                        className="inline-flex items-center justify-center rounded-full border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-primary hover:text-primary dark:border-white/10 dark:text-slate-200"
                      >
                        Details
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })()}
      </div>

      {/* Remaining standard navigation links */}
      {secondaryLinks.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          onClick={() => setOpenMenu(null)}
          className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
            pathname?.startsWith(l.href)
              ? "bg-[var(--surface)] text-[var(--text)]"
              : "text-[var(--text-muted)] hover:bg-[var(--surface)] hover:text-[var(--text)]"
          }`}
        >
          {l.label}
        </Link>
      ))}
    </div>
  );
}

export function MobileNavMenus({ onClose }: { onClose: () => void }) {
  const [section, setSection] = useState<MenuKey>("tools");

  const secondaryLinks = navLinks.filter(
    (l) => l.href !== "/tools" && l.href !== "/products"
  );

  return (
    <div className="space-y-1">
      <button
        type="button"
        onClick={() => setSection((s) => (s === "tools" ? null : "tools"))}
        className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-semibold text-[var(--text)] hover:bg-[var(--surface)]"
      >
        <span>Built-in Tools (8)</span>
        <Icon
          name="chevronDown"
          size={16}
          className={`transition-transform ${section === "tools" ? "rotate-180 text-primary" : ""}`}
        />
      </button>
      {section === "tools" && (
        <div className="space-y-1.5 px-2 pb-2">
          <div className="grid grid-cols-2 gap-1">
            {TOOLS_META.map((tool) => (
              <Link
                key={tool.id}
                href={tool.id === "image" ? "/tools" : `/tools?tab=${tool.id}`}
                onClick={onClose}
                className="flex items-center gap-2 rounded-lg bg-[var(--surface)] px-2.5 py-2 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text)]"
              >
                <Icon name={tool.icon} size={13} className="text-primary shrink-0" />
                <span className="truncate">{tool.shortLabel}</span>
              </Link>
            ))}
          </div>
          <Link
            href="/tools"
            onClick={onClose}
            className="flex items-center justify-between rounded-lg border border-primary/25 bg-primary/10 px-3 py-2 text-xs font-semibold text-primary"
          >
            <span>Open Full Tools Workbench</span>
            <Icon name="arrowRight" size={13} />
          </Link>
        </div>
      )}

      <button
        type="button"
        onClick={() => setSection((s) => (s === "apps" ? null : "apps"))}
        className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-semibold text-[var(--text)] hover:bg-[var(--surface)]"
      >
        <span>Studio Subdomains ({products.length})</span>
        <Icon
          name="chevronDown"
          size={16}
          className={`transition-transform ${section === "apps" ? "rotate-180 text-primary" : ""}`}
        />
      </button>
      {section === "apps" && (
        <div className="space-y-1.5 px-2 pb-2">
          <div className="grid max-h-60 grid-cols-1 gap-1 overflow-y-auto">
            {products.map((app) => (
              <a
                key={app.slug}
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="flex items-center justify-between rounded-lg bg-[var(--surface)] px-3 py-2 text-xs"
              >
                <span className="flex items-center gap-2 font-medium text-[var(--text)]">
                  <ProductLogo product={app} size={20} />
                  {app.name}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-primary">
                  {getHost(app.url)} <Icon name="arrowUpRight" size={11} />
                </span>
              </a>
            ))}
          </div>
          <Link
            href="/products"
            onClick={onClose}
            className="flex items-center justify-between rounded-lg border border-primary/25 bg-primary/10 px-3 py-2 text-xs font-semibold text-primary"
          >
            <span>All {products.length} Apps &amp; Subdomain Guides</span>
            <Icon name="arrowRight" size={13} />
          </Link>
        </div>
      )}

      {secondaryLinks.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          onClick={onClose}
          className="block rounded-xl px-4 py-3 text-sm font-medium text-[var(--text-muted)] transition hover:bg-[var(--surface)] hover:text-[var(--text)]"
        >
          {l.label}
        </Link>
      ))}
    </div>
  );
}
