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
  hint: string;
  icon: IconName;
  slugs: string[];
};

const APP_GROUPS: AppGroup[] = [
  {
    title: "Video & Audio",
    hint: "Edit, make, convert",
    icon: "film",
    slugs: ["videocut", "videomaker", "noiseremover", "videotogif", "videotoimages", "satisfying-video-maker"],
  },
  {
    title: "Creator & Web",
    hint: "Sites & YouTube",
    icon: "layout",
    slugs: ["linkinbio", "minisites", "utubeflow", "webly", "iloveconvert"],
  },
  {
    title: "3D & Games",
    hint: "Models & games",
    icon: "box",
    slugs: ["models", "games", "voltarc", "javaplay", "apps"],
  },
];

/** The newest product, shown in the strip at the bottom of the Studio Apps menu. */
const FEATURED_SLUG = "noiseremover";

/** Only the latest launches get a "New" badge in the menu, so the badge still means something. */
const RECENT_SLUGS = new Set(["noiseremover", "minisites"]);

const PANEL =
  "absolute top-full z-50 mt-3 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_30px_80px_-24px_rgba(15,23,42,0.35)] dark:border-white/10 dark:bg-[#0b0f17] dark:shadow-[0_30px_80px_-24px_rgba(0,0,0,0.85)]";

function getHost(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

/** The groups above, plus a "More" group for any product not listed in one, so a new product is never left out. */
function appGroups(bySlug: Map<string, Product>) {
  const listed = new Set(APP_GROUPS.flatMap((g) => g.slugs));
  const rest = products.filter((p) => !listed.has(p.slug)).map((p) => p.slug);
  const groups = rest.length
    ? [...APP_GROUPS, { title: "More", hint: "Other apps", icon: "sparkles" as IconName, slugs: rest }]
    : APP_GROUPS;
  return groups.map((g) => ({
    ...g,
    list: g.slugs.map((s) => bySlug.get(s)).filter((p): p is Product => Boolean(p)),
  }));
}

function AppCard({ app, onPick }: { app: Product; onPick: () => void }) {
  return (
    <a
      href={app.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onPick}
      className="group flex items-start gap-3 rounded-xl p-3 transition hover:bg-slate-50 dark:hover:bg-white/[0.04]"
    >
      <ProductLogo product={app} size={40} className="shrink-0" />
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <span className="text-sm font-semibold text-slate-900 transition group-hover:text-primary dark:text-white">
            {app.name}
          </span>
          {RECENT_SLUGS.has(app.slug) && (
            <span className="rounded-md bg-primary/10 px-1.5 py-px text-[10px] font-semibold text-primary">New</span>
          )}
        </span>
        <span className="mt-0.5 line-clamp-2 block text-[12.5px] leading-snug text-slate-500 dark:text-slate-400">
          {app.tagline}
        </span>
      </span>
    </a>
  );
}

function MenuButton({
  label,
  open,
  active,
  onClick,
}: {
  label: string;
  open: boolean;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-expanded={open}
      onClick={onClick}
      className={`cursor-pointer inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition ${
        open || active
          ? "bg-[var(--surface)] text-[var(--text)]"
          : "text-[var(--text-muted)] hover:bg-[var(--surface)] hover:text-[var(--text)]"
      }`}
    >
      <span>{label}</span>
      <Icon
        name="chevronDown"
        size={14}
        className={`transition-transform duration-150 ${open ? "rotate-180 text-primary" : "opacity-70"}`}
      />
    </button>
  );
}

export function DesktopNavMenus() {
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [tab, setTab] = useState(0);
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

  const secondaryLinks = navLinks.filter((l) => l.href !== "/tools" && l.href !== "/products");
  const close = () => setOpenMenu(null);

  return (
    <div ref={wrapRef} className="relative flex items-center gap-1">
      {/* Tools menu */}
      <div className="relative">
        <MenuButton
          label="Tools"
          open={openMenu === "tools"}
          active={Boolean(pathname?.startsWith("/tools"))}
          onClick={() => setOpenMenu((m) => (m === "tools" ? null : "tools"))}
        />

        {openMenu === "tools" && (
          <div className={`${PANEL} left-0 w-[620px]`}>
            <div className="flex items-center justify-between px-6 pb-3 pt-5">
              <div>
                <p className="text-[15px] font-semibold tracking-tight text-slate-900 dark:text-white">Built-in tools</p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {TOOLS_META.length} quick tools that work right here on codelove.in
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-1 px-3 pb-3">
              {TOOLS_META.map((tool) => (
                <Link
                  key={tool.id}
                  href={tool.id === "image" ? "/tools" : `/tools?tab=${tool.id}`}
                  onClick={close}
                  className="group flex items-center gap-3 rounded-xl p-3 transition hover:bg-slate-50 dark:hover:bg-white/[0.04]"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-slate-600 transition group-hover:bg-primary group-hover:text-white dark:bg-white/[0.06] dark:text-slate-300">
                    <Icon name={tool.icon} size={18} />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-slate-900 dark:text-white">
                      {tool.shortLabel}
                    </span>
                    <span className="block truncate text-[12.5px] text-slate-500 dark:text-slate-400">{tool.badge}</span>
                  </span>
                </Link>
              ))}
            </div>

            <Link
              href="/tools"
              onClick={close}
              className="group flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-6 py-3.5 text-sm transition hover:bg-slate-100 dark:border-white/[0.06] dark:bg-white/[0.02] dark:hover:bg-white/[0.04]"
            >
              <span className="text-slate-600 dark:text-slate-400">Use them all side by side in one workbench</span>
              <span className="inline-flex items-center gap-1 font-semibold text-primary">
                Open workbench
                <Icon name="arrowRight" size={14} className="transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>
        )}
      </div>

      {/* Studio Apps menu (positioned against the whole nav row, so it sits centred under it) */}
      <div>
        <MenuButton
          label="Studio Apps"
          open={openMenu === "apps"}
          active={Boolean(pathname?.startsWith("/products"))}
          onClick={() => setOpenMenu((m) => (m === "apps" ? null : "apps"))}
        />

        {openMenu === "apps" &&
          (() => {
            const groups = appGroups(bySlug);
            const current = groups[Math.min(tab, groups.length - 1)];
            const featured = bySlug.get(FEATURED_SLUG);
            return (
              <div className={`${PANEL} left-1/2 flex w-[880px] max-w-[calc(100vw-2rem)] -translate-x-1/2`}>
                {/* Category rail */}
                <div className="flex w-[240px] shrink-0 flex-col border-r border-slate-100 bg-slate-50/70 p-3 dark:border-white/[0.06] dark:bg-white/[0.02]">
                  <div className="px-3 pb-3 pt-2">
                    <p className="text-[15px] font-semibold tracking-tight text-slate-900 dark:text-white">Studio Apps</p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{products.length} free apps by CodeLove</p>
                  </div>
                  <div className="space-y-1">
                    {groups.map((g, i) => {
                      const on = g.title === current.title;
                      return (
                        <button
                          key={g.title}
                          type="button"
                          onMouseEnter={() => setTab(i)}
                          onFocus={() => setTab(i)}
                          onClick={() => setTab(i)}
                          className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                            on
                              ? "bg-white shadow-sm ring-1 ring-slate-200/80 dark:bg-white/[0.07] dark:ring-white/10"
                              : "hover:bg-white/60 dark:hover:bg-white/[0.03]"
                          }`}
                        >
                          <span
                            className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg transition ${
                              on ? "bg-primary text-white" : "bg-slate-200/70 text-slate-500 dark:bg-white/[0.06] dark:text-slate-400"
                            }`}
                          >
                            <Icon name={g.icon} size={16} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span
                              className={`block text-sm font-semibold ${on ? "text-slate-900 dark:text-white" : "text-slate-700 dark:text-slate-300"}`}
                            >
                              {g.title}
                            </span>
                            <span className="block truncate text-xs text-slate-500 dark:text-slate-500">{g.hint}</span>
                          </span>
                          <span className="text-xs font-medium tabular-nums text-slate-400">{g.list.length}</span>
                        </button>
                      );
                    })}
                  </div>
                  <Link
                    href="/products"
                    onClick={close}
                    className="group mt-auto flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:text-primary dark:text-slate-300"
                  >
                    See all {products.length} apps
                    <Icon name="arrowRight" size={14} className="transition group-hover:translate-x-0.5" />
                  </Link>
                </div>

                {/* Apps in the chosen category */}
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="grid grid-cols-2 gap-1 p-3">
                    {current.list.map((app) => (
                      <AppCard key={app.slug} app={app} onPick={close} />
                    ))}
                  </div>

                  {featured && (
                    <a
                      href={featured.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={close}
                      className="group mt-auto flex items-center gap-3 border-t border-slate-100 px-6 py-3.5 transition hover:bg-slate-50 dark:border-white/[0.06] dark:hover:bg-white/[0.03]"
                    >
                      <span className="rounded-md bg-gradient-to-r from-primary to-secondary px-2 py-0.5 text-[11px] font-semibold text-white">
                        New
                      </span>
                      <span className="min-w-0 flex-1 truncate text-sm text-slate-600 dark:text-slate-400">
                        <span className="font-semibold text-slate-900 dark:text-white">{featured.name}</span>
                        {" · "}
                        {featured.tagline}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary">
                        Try it free
                        <Icon name="arrowUpRight" size={14} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </a>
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
          onClick={close}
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
