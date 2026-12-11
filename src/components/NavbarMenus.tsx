"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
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
    slugs: ["videocut", "videomaker", "noiseremover", "audiototext", "audiotranslator", "videotogif", "videotoimages", "satisfying-video-maker"],
  },
  {
    title: "Creator & Web",
    hint: "Sites, icons & YouTube",
    icon: "layout",
    slugs: ["icons", "linkinbio", "minisites", "utubeflow", "webly", "iloveconvert"],
  },
  {
    title: "3D, HDRI & Games",
    hint: "Models, PBR, skies & games",
    icon: "box",
    slugs: ["models", "pbr-textures", "hdri", "games", "voltarc", "javaplay", "apps"],
  },
];

/** The newest product, shown in the strip at the bottom of the Studio Apps menu. */
const FEATURED_SLUG = "pbr-textures";

/** Only the latest launches get a "New" badge in the menu, so the badge still means something. */
const RECENT_SLUGS = new Set(["icons", "hdri", "pbr-textures"]);

/** Both menus use the same black panel in light and dark themes. */
const PANEL =
  "absolute top-full z-50 mt-6 overflow-hidden rounded-2xl border border-white/10 bg-black text-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]";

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
      className="group flex items-start gap-3 rounded-xl p-3 transition hover:bg-white/[0.06]"
    >
      <ProductLogo product={app} size={40} className="shrink-0" />
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <span className="text-sm font-semibold text-white">{app.name}</span>
          {RECENT_SLUGS.has(app.slug) && (
            <span className="rounded-md bg-white/10 px-1.5 py-px text-[10px] font-semibold text-white/80">New</span>
          )}
        </span>
        <span className="mt-0.5 line-clamp-2 block text-[12.5px] leading-snug text-neutral-400 transition group-hover:text-neutral-300">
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
        className={`transition-transform duration-150 ${open ? "rotate-180" : "opacity-70"}`}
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
            <div className="px-6 pb-3 pt-5">
              <p className="text-[15px] font-semibold tracking-tight text-white">Built-in tools</p>
              <p className="mt-0.5 text-xs text-neutral-400">
                {TOOLS_META.length} quick tools that work right here on codelove.in
              </p>
            </div>

            <div className="grid grid-cols-2 gap-1 px-3 pb-3">
              {TOOLS_META.map((tool) => (
                <Link
                  key={tool.id}
                  href={tool.id === "image" ? "/tools" : `/tools?tab=${tool.id}`}
                  onClick={close}
                  className="group flex items-center gap-3 rounded-xl p-3 transition hover:bg-white/[0.06]"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-neutral-300 transition group-hover:border-white group-hover:bg-white group-hover:text-black">
                    <Icon name={tool.icon} size={18} />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-white">{tool.shortLabel}</span>
                    <span className="block truncate text-[12.5px] text-neutral-400">{tool.badge}</span>
                  </span>
                </Link>
              ))}
            </div>

            <Link
              href="/tools"
              onClick={close}
              className="group flex items-center justify-between border-t border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm transition hover:bg-white/[0.06]"
            >
              <span className="text-neutral-400">Use them all side by side in one workbench</span>
              <span className="inline-flex items-center gap-1 font-semibold text-white">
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
                <div className="flex w-[240px] shrink-0 flex-col border-r border-white/10 bg-white/[0.03] p-3">
                  <div className="px-3 pb-3 pt-2">
                    <p className="text-[15px] font-semibold tracking-tight text-white">Studio Apps</p>
                    <p className="mt-0.5 text-xs text-neutral-400">{products.length} free apps by CodeLove</p>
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
                            on ? "bg-white/[0.08] ring-1 ring-white/10" : "hover:bg-white/[0.04]"
                          }`}
                        >
                          <span
                            className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg transition ${
                              on ? "bg-white text-black" : "bg-white/[0.06] text-neutral-400"
                            }`}
                          >
                            <Icon name={g.icon} size={16} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className={`block text-sm font-semibold ${on ? "text-white" : "text-neutral-300"}`}>
                              {g.title}
                            </span>
                            <span className="block truncate text-xs text-neutral-500">{g.hint}</span>
                          </span>
                          <span className="text-xs font-medium tabular-nums text-neutral-500">{g.list.length}</span>
                        </button>
                      );
                    })}
                  </div>
                  <Link
                    href="/products"
                    onClick={close}
                    className="group mt-auto flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-neutral-300 transition hover:text-white"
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
                      className="group mt-auto flex items-center gap-3 border-t border-white/10 px-6 py-3.5 transition hover:bg-white/[0.04]"
                    >
                      <span className="rounded-md bg-gradient-to-r from-primary to-secondary px-2 py-0.5 text-[11px] font-semibold text-white">
                        New
                      </span>
                      <span className="min-w-0 flex-1 truncate text-sm text-neutral-400">
                        <span className="font-semibold text-white">{featured.name}</span>
                        {" · "}
                        {featured.tagline}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-black transition group-hover:bg-neutral-200">
                        Try it free
                        <Icon name="arrowUpRight" size={13} />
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

function MobileSection({
  title,
  count,
  open,
  onToggle,
  children,
}: {
  title: string;
  count: number;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className="border-b border-white/10 last:border-b-0">
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className="flex w-full items-center justify-between px-2 py-3.5 text-left"
      >
        <span className="flex items-center gap-2 text-[15px] font-semibold text-white">
          {title}
          <span className="rounded-md bg-white/10 px-1.5 py-px text-[11px] font-medium text-neutral-300">{count}</span>
        </span>
        <Icon
          name="chevronDown"
          size={18}
          className={`text-neutral-400 transition-transform duration-200 ${open ? "rotate-180 text-white" : ""}`}
        />
      </button>
      {open && <div className="pb-4">{children}</div>}
    </div>
  );
}

export function MobileNavMenus({ onClose }: { onClose: () => void }) {
  const [section, setSection] = useState<MenuKey>("apps");
  const bySlug = new Map(products.map((p) => [p.slug, p]));
  const groups = appGroups(bySlug);
  const secondaryLinks = navLinks.filter((l) => l.href !== "/tools" && l.href !== "/products");
  const toggle = (k: MenuKey) => setSection((s) => (s === k ? null : k));

  return (
    <div>
      <MobileSection title="Studio Apps" count={products.length} open={section === "apps"} onToggle={() => toggle("apps")}>
        <div className="space-y-4">
          {groups.map((g) => (
            <div key={g.title}>
              <p className="mb-1.5 flex items-center gap-1.5 px-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-neutral-500">
                <Icon name={g.icon} size={12} />
                {g.title}
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {g.list.map((app) => (
                  <a
                    key={app.slug}
                    href={app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClose}
                    className="flex min-w-0 items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.03] p-2.5 transition active:bg-white/[0.08]"
                  >
                    <ProductLogo product={app} size={30} className="shrink-0" />
                    <span className="min-w-0">
                      <span className="line-clamp-2 block text-[13px] font-semibold leading-tight text-white">{app.name}</span>
                      {RECENT_SLUGS.has(app.slug) && <span className="text-[11px] font-medium text-primary">New</span>}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          ))}
          <Link
            href="/products"
            onClick={onClose}
            className="flex items-center justify-between rounded-xl bg-white/[0.06] px-3.5 py-3 text-sm font-semibold text-white"
          >
            See all {products.length} apps
            <Icon name="arrowRight" size={15} />
          </Link>
        </div>
      </MobileSection>

      <MobileSection title="Built-in Tools" count={TOOLS_META.length} open={section === "tools"} onToggle={() => toggle("tools")}>
        <div className="grid grid-cols-2 gap-1.5">
          {TOOLS_META.map((tool) => (
            <Link
              key={tool.id}
              href={tool.id === "image" ? "/tools" : `/tools?tab=${tool.id}`}
              onClick={onClose}
              className="flex min-w-0 items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.03] p-2.5 transition active:bg-white/[0.08]"
            >
              <span className="grid h-[30px] w-[30px] shrink-0 place-items-center rounded-lg bg-white/[0.08] text-neutral-200">
                <Icon name={tool.icon} size={15} />
              </span>
              <span className="truncate text-[13px] font-semibold text-white">{tool.shortLabel}</span>
            </Link>
          ))}
        </div>
        <Link
          href="/tools"
          onClick={onClose}
          className="mt-3 flex items-center justify-between rounded-xl bg-white/[0.06] px-3.5 py-3 text-sm font-semibold text-white"
        >
          Open workbench
          <Icon name="arrowRight" size={15} />
        </Link>
      </MobileSection>

      <div className="py-2">
        {secondaryLinks.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            onClick={onClose}
            className="flex items-center justify-between rounded-xl px-2 py-3 text-[15px] font-medium text-neutral-300 transition active:bg-white/[0.06]"
          >
            {l.label}
            <Icon name="arrowRight" size={15} className="text-neutral-600" />
          </Link>
        ))}
      </div>
    </div>
  );
}
