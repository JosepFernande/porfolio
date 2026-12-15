"use client";

import { useLocale, useTranslations } from "next-intl";
import { LanguageOutlined } from "@mui/icons-material";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/i18n/config";

export default function LanguageToggle() {
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("LanguageToggle");
  const current = useLocale() as Locale;
  const next: Locale = current === "es" ? "en" : "es";

  // Each language has its own URL: go to the same page in the other language
  // (/proyectos ↔ /en/projects). The middleware remembers the choice in a cookie.
  function toggle() {
    router.replace(pathname, { locale: next });
  }

  return (
    <button
      type="button"
      onClick={toggle}
      // The accessible name must contain the visible text ("ES"): WCAG 2.5.3 Label in Name
      aria-label={`${current.toUpperCase()}: ${t("ariaLabel")}`}
      className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-800/60 text-slate-600 dark:text-slate-300 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <LanguageOutlined fontSize="small" />
      <span>{current.toUpperCase()}</span>
    </button>
  );
}
