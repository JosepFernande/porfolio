import type { Metadata } from "next";
import { locales, type Locale } from "./config";
import { getPathname } from "./navigation";
import { routing, type AppPathname } from "./routing";

export const SITE_URL = "https://fernandezjosep.dev";
export const SITE_NAME = "Josep Fernández Ortega Portfolio";

const OG_LOCALE: Record<Locale, string> = { es: "es_ES", en: "en_US" };

/** Shared with app/[locale]/opengraph-image.tsx, which renders the image. */
export const OG_IMAGE = {
  alt: "Josep Fernández Ortega — Full Stack Developer (Angular, NestJS)",
  width: 1200,
  height: 630,
} as const;

/** Public URL path of an internal pathname in a given locale (e.g. /proyectos → /en/projects). */
export function localizedPath(href: AppPathname, locale: Locale): string {
  return getPathname({ href, locale });
}

/**
 * Canonical, hreflang alternates, Open Graph and Twitter card for one page in
 * one locale. Next replaces (does not merge) openGraph and twitter between
 * layout and page, images included, so every page gets the full objects here.
 */
export function localizedMetadata(
  href: AppPathname,
  locale: Locale,
  copy: { readonly title: string; readonly description: string },
): Pick<Metadata, "alternates" | "openGraph" | "twitter"> {
  const languages = Object.fromEntries(locales.map((l) => [l, localizedPath(href, l)]));
  // The image route always carries the locale segment (app/[locale]/opengraph-image).
  const image = { url: `/${locale}/opengraph-image`, type: "image/png", ...OG_IMAGE };
  return {
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
      images: [image],
    },
    alternates: {
      canonical: localizedPath(href, locale),
      languages: { ...languages, "x-default": localizedPath(href, routing.defaultLocale) },
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: copy.title,
      description: copy.description,
      url: localizedPath(href, locale),
      locale: OG_LOCALE[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      images: [image],
    },
  };
}
