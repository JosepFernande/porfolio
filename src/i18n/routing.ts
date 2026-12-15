import { defineRouting } from "next-intl/routing";
import { defaultLocale, locales } from "./config";

/**
 * Each language has its own URL so search engines can index both.
 * Spanish (default) keeps the unprefixed URLs; English lives under /en.
 * Keys are the internal pathnames (the folder names under app/[locale]);
 * values are the public, translated URLs.
 */
export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: "as-needed",
  pathnames: {
    "/": "/",
    "/proyectos": { es: "/proyectos", en: "/projects" },
    "/politica-de-privacidad": { es: "/politica-de-privacidad", en: "/privacy-policy" },
    "/terminos-de-servicio": { es: "/terminos-de-servicio", en: "/terms-of-service" },
  },
});

export type AppPathname = keyof typeof routing.pathnames;
