# Portfolio — Josep Fernández Ortega

Personal portfolio built with Next.js. Bilingual (Spanish and English), light and dark themes, and designed to meet WCAG 2.2 AA.

## Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS 4 with theme tokens in `src/app/globals.css`, plus MUI icons
- **i18n:** `next-intl` (messages in `messages/es.json` and `messages/en.json`, locale stored in a cookie)
- **Forms:** React Hook Form + Zod
- **Contact:** Resend (email) and Upstash Redis (rate limiting)
- **Analytics:** Vercel Analytics

## Getting started

```bash
pnpm install
pnpm dev        # http://localhost:3000 (Next picks the next free port if busy)
```

Other scripts: `pnpm build`, `pnpm start`, `pnpm lint`.

The site renders without any environment variables. Only the contact form needs them. Create `.env.local`:

```
RESEND_API_KEY=
CONTACT_EMAIL_FROM=
CONTACT_EMAIL_TO=
KV_REST_API_URL=
KV_REST_API_TOKEN=
```

Never commit `.env.local`.

## Project structure

```
messages/             Translations (es, en)
public/               Static assets (photo, CV PDFs, certificates)
src/app/              Routes, layout, SEO files (robots, sitemap, OG image, icon)
src/components/       Sections and shared UI
src/const/            Static data (skills, certifications, icon maps)
src/i18n/             next-intl configuration
src/lib/contact/      Validation and email template for the contact form
```

## Design system

The full system is documented in [`DESIGN.md`](DESIGN.md) (product context in [`PRODUCT.md`](PRODUCT.md)). In short, "The Engineer's Broadsheet": warm paper, ink and one accent, defined by tokens instead of hardcoded colors.

- **Palette:** warm paper and ink with a single accent, Ember: `#b3400c` (light) / `#ff8a57` (dark). `--primary`, `--primary-hover` and `--on-primary` switch with the `.dark` class and are exposed to Tailwind through `@theme inline`.
- **Neutrals:** Tailwind `slate` and `gray` scales are overridden with warm paper tones, so existing utilities recolor automatically.
- **Typography:** Instrument Serif (weight 400) for `h1`/`h2` and display headings, Host Grotesk for body, and JetBrains Mono (`--font-mono`, `.ed-label`) for labels and technical details.
- **Geometry:** radii collapse to 0–4px and shadows to a 1px hairline; depth comes from rules and tone.
- **Components:** `.ed-btn`, `.ed-btn-ghost`, `.ed-chip` and `.ed-chip-accent` in `src/app/globals.css`.
- **Diagram panel:** `CaseVisual` uses the `dark` class, so every `dark:` variant applies inside it in both themes.

When adding UI, use `bg-primary` with `text-on-primary` (not `text-white`), and `slate-300` for secondary text on dark surfaces.

## Accessibility

- Skip link, landmarks, visible focus rings, `aria-current` on navigation, and a focus-trapped mobile drawer.
- Contrast is verified for text (4.5:1) and UI components (3:1).
- No horizontal scroll down to 320 px, and `prefers-reduced-motion` is respected.
- Audit with axe-core (WCAG 2.0, 2.1 and 2.2 A/AA) in light and dark themes, on desktop and mobile, in both languages.

## Content notes

Some professional projects are described without naming clients, under NDA. Case study visuals are abstract diagrams (`src/components/CaseVisual.tsx`), not screenshots.

## Deployment

Built to run on Vercel (Vercel Analytics is enabled). Set the environment variables above in the project settings.
