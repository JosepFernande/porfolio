# Locale URLs

Objective: give each language its own crawlable URL so the English version can be indexed. Branch `feat/locale-urls` (from `dev`). Delivery: `ask-on-risk`. Runner: Playwright e2e (`e2e/`), plus `tsc --noEmit`, `pnpm lint`, `pnpm build`.

## Specs

- S1. next-intl routing with `localePrefix: "as-needed"`: Spanish (default) keeps its current URLs, English lives under `/en`.
- S2. English slugs are translated, per the user's choice:
  - `/` → `/en`
  - `/proyectos` → `/en/projects`
  - `/politica-de-privacidad` → `/en/privacy-policy`
  - `/terminos-de-servicio` → `/en/terms-of-service`
- S3. Pages render statically per locale; `<html lang>` comes from the URL; an unknown locale returns 404.
- S4. `proxy.ts` skips `api`, `_next`, `_vercel`, files with a dot, `opengraph-image` and `icon`.
- S5. Internal links use the i18n `Link` with internal pathnames; `LanguageToggle` navigates to the equivalent URL in the other language.
- S6. Each page emits a per-locale canonical, `hreflang` alternates (`es`, `en`, `x-default` → Spanish), and `og:locale` + `og:locale:alternate`; each locale has its own OG image.
- S7. The sitemap lists both language versions of every page, linked through `alternates.languages`.
- S8. e2e covers: `/en` serves `lang="en"`, hreflang present, toggle reaches the equivalent URL, Spanish URLs still return 200, sitemap lists both locales; existing specs keep passing.

## Tasks

| ID | Specs | Route | Status | Commit |
|---|---|---|---|---|
| T1 | S1, S2, S4 | inline | done | feat(i18n) commit |
| T2 | S3 | inline | done | feat(i18n) commit |
| T3 | S5 | inline | done | feat(i18n) commit |
| T4 | S6, S7 | inline | done | feat(i18n) commit |
| T5 | S8 | inline | done | feat(i18n) commit |

Route evidence: one coupled behavior (routing change touches every page), no independent parallel units, so the Writer trigger does not fire; work stays inline.

## Log

- L1 (2026-12-15, user): "dale, planificá la migración a URLs por idioma" → plan accepted; slugs choice: "Traducidos (Recommended)" (es: /proyectos, en: /en/projects; es: /politica-de-privacidad, en: /en/privacy-policy; es: /terminos-de-servicio, en: /en/terms-of-service). Then: "dale, arrancá con la implementación".
- L2: Current state: one URL per page, locale chosen by `locale` cookie or `Accept-Language` (`src/i18n/request.ts`), `localePrefix: "never"`, single canonical, no hreflang; all pages dynamic (`ƒ`).
- L3 (RED): `e2e/08-locale-urls.spec.ts` against the pre-change build: 15 failed (new behavior), 5 passed (Spanish URLs and 404 pins).
- L4 (GREEN): T1–T5 implemented inline. Pages are now SSG per locale. Existing specs 06/07 assumed one URL per page while Playwright runs `en-US`; scoped their Spanish assertions with `test.use({ locale: "es-ES" })` and added the English counterpart for 06.
- L5 (differential check): non-page routes unchanged (`/icon`, `/robots.txt`, `/favicon.ico`, static files, `/api/contact` excluded from the proxy). Found a regression no test covered: `og:image` disappeared from every page, because `app/` lost its root layout and page-level `openGraph` replaces images. Fix: `opengraph-image` moved to `app/[locale]`, matcher lets `.*opengraph-image` through, `localizedMetadata` declares og/twitter images explicitly; spec asserts both tags and a 200 `image/png`. Also: subpages previously inherited the home `og:url` and twitter title in production; now each page has its own.
- L6: the old preview URL `/opengraph-image` would 404; added a permanent redirect to `/es/opengraph-image` (`next.config.ts`) with a RED→GREEN test.
- L7: Result: 84/84 e2e (desktop + mobile), `tsc` clean, lint clean, build clean. Behavior note: `/` with an English browser now redirects (307) to `/en`; the old `locale` cookie is ignored (next-intl uses `NEXT_LOCALE`). Risk: item 3 (public URL / redirect behavior and preview image path).
