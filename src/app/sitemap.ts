import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { localizedPath, SITE_URL } from "@/i18n/metadata";
import type { AppPathname } from "@/i18n/routing";

type PageEntry = Pick<MetadataRoute.Sitemap[number], "changeFrequency" | "priority">;

const PAGES: Record<AppPathname, PageEntry> = {
  "/": { changeFrequency: "monthly", priority: 1 },
  "/proyectos": { changeFrequency: "monthly", priority: 0.8 },
  "/politica-de-privacidad": { priority: 0.2 },
  "/terminos-de-servicio": { priority: 0.2 },
};

const absolute = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

/** One entry per page and language, each listing every language version as an alternate. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return (Object.entries(PAGES) as [AppPathname, PageEntry][]).flatMap(([href, entry]) => {
    const languages = Object.fromEntries(
      locales.map((locale) => [locale, absolute(localizedPath(href, locale))]),
    );
    return locales.map((locale) => ({
      url: absolute(localizedPath(href, locale)),
      lastModified,
      ...entry,
      alternates: { languages },
    }));
  });
}
