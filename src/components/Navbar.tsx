"use client";

import { FileDownloadOutlined, Menu } from "@mui/icons-material";
import { useEffect, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import LanguageToggle from "./LanguageToggle";
import MobileMenu from "./MobileMenu";
import NavDropdown from "./NavDropdown";
import {
  NAV_ENTRIES,
  NAV_FOCUS_RING,
  SECTION_IDS,
  type ResolvedNavEntry,
} from "@/const/nav.data";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { Link as LocaleLink, getPathname, usePathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/config";
import { cvHref } from "@/const/cv";

export default function Navbar() {
  const t = useTranslations("Navbar");
  const locale = useLocale();
  const pathname = usePathname();
  // Sections only exist on the home page; elsewhere anchors must point back to
  // the home of the current language (/ or /en). usePathname is locale-free.
  const isHome = pathname === "/";
  const anchorBase = isHome ? "" : getPathname({ href: "/", locale: locale as Locale });
  const cv = cvHref(locale);
  const [scrollHref, setActiveHref] = useState("#inicio");
  // No section is "current" away from the home page.
  const activeHref = isHome ? scrollHref : "";
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const navEntries: ResolvedNavEntry[] = NAV_ENTRIES.map((entry) =>
    entry.type === "link"
      ? {
          type: "link",
          href: `${anchorBase}#${entry.sectionId}`,
          label: t(`items.${entry.i18nKey}`),
        }
      : {
          type: "group",
          key: entry.groupKey,
          label: t(`groups.${entry.groupKey}`),
          items: entry.children.map((child) => ({
            href: `${anchorBase}#${child.sectionId}`,
            label: t(`items.${child.i18nKey}`),
          })),
        },
  );

  useEffect(() => {
    if (!isHome) return;

    const setFromHash = () => {
      const hash = globalThis.location.hash;
      if (hash && SECTION_IDS.some((id) => `#${id}` === hash)) {
        setActiveHref(hash);
      }
    };

    const onScroll = () => {
      const offset = 140;
      let current = "#inicio";

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top - offset <= 0) {
          current = `#${id}`;
        }
      }

      setActiveHref(current);
    };

    setFromHash();
    onScroll();

    globalThis.addEventListener("hashchange", setFromHash);
    globalThis.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      globalThis.removeEventListener("hashchange", setFromHash);
      globalThis.removeEventListener("scroll", onScroll);
    };
  }, [isHome]);

  return (
    <>
      <a
        href="#inicio"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-primary focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-on-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
      >
        {t("skipToContent")}
      </a>
      <header className="w-full border-b border-slate-200 dark:border-slate-700 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-300 mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-6">
          <LocaleLink
            href="/"
            className="flex items-baseline gap-2 text-gray-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span aria-hidden="true" className="font-(family-name:--font-heading) text-3xl leading-none">
              JF<span className="text-primary">.</span>
            </span>
            {/* Visible name from sm up; screen-reader-only below, so the link always has a name */}
            <span className="sr-only sm:hidden">Josep Fernández Ortega</span>
            <span className="hidden sm:inline ed-label text-slate-600 dark:text-slate-300">
              Josep Fernández Ortega
            </span>
          </LocaleLink>

          <nav aria-label={t("ariaLabel")} className="hidden xl:flex items-center gap-7">
            {navEntries.map((entry) =>
              entry.type === "group" ? (
                <NavDropdown
                  key={entry.key}
                  label={entry.label}
                  items={entry.items}
                  activeHref={activeHref}
                  onNavigate={setActiveHref}
                />
              ) : (
                <Link
                  key={entry.href}
                  className={`relative py-1 text-sm font-medium transition-colors after:absolute after:left-0 after:-bottom-0.5 after:h-px after:bg-primary after:w-full after:origin-left after:transition-transform after:duration-(--duration-fast) after:ease-(--ease-smooth-out) ${
                    activeHref === entry.href
                      ? "text-primary after:scale-x-100"
                      : "text-slate-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white after:scale-x-0 hover:after:scale-x-100"
                  } ${NAV_FOCUS_RING}`}
                  href={entry.href}
                  onClick={() => setActiveHref(entry.href)}
                  aria-current={activeHref === entry.href ? "page" : undefined}
                >
                  {entry.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-4">
            <div className="sm:flex hidden items-center gap-4">
              <LanguageToggle />
              <ThemeToggle variant="icon" />
            </div>
            <a
              href={cv}
              download
              className="ed-btn hidden sm:inline-flex min-h-10! py-2! px-4! text-sm!"
            >
              <span>{t("downloadCv")}</span>
              <FileDownloadOutlined className="text-xl!" />
            </a>
            <button
              type="button"
              ref={triggerRef}
              className="flex xl:hidden p-2 rounded-sm hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={t("menu.toggle")}
              onClick={() => setIsOpen(true)}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        triggerRef={triggerRef}
        entries={navEntries}
        activeHref={activeHref}
        localeToggle={<LanguageToggle />}
        themeToggle={<ThemeToggle variant="icon" />}
        cvCta={
          <a
            href={cv}
            download
            className="ed-btn"
          >
            <span>{t("downloadCv")}</span>
            <FileDownloadOutlined />
          </a>
        }
      />
    </>
  );
}
