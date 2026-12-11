# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two primary audiences with equal weight:

- **Recruiters and tech leads** deciding whether to invite Josep to interview for a full-time Full Stack role (Angular + NestJS). They scan fast, look for stack fit, seniority signals and proof of real work.
- **Freelance clients** (companies or founders) deciding whether to hire Josep for a concrete project. They look for evidence he can own a product end to end and communicate decisions clearly.

Both arrive mostly from LinkedIn, the CV or a direct link, and the job ends in one of two actions: download the CV or send a message through the contact form.

## Product Purpose

Personal portfolio of Josep Fernández Ortega, Full Stack Developer (Angular, NestJS, Prisma, PostgreSQL). It exists to turn a visit into a conversation: an interview request or a project inquiry. Success means a visitor understands within seconds what Josep builds and how he thinks, then reaches the CV or the contact form.

## Positioning

Not "another Angular/NestJS developer". The differentiators, in this order:

1. **Clean architecture:** multi-tenant design, monorepos, documented and dated decisions (Adquira is the flagship proof).
2. **Design systems:** token-based UI, consistency between frontend code and product design.
3. **AI-assisted development with judgment:** "AI executes, I direct and verify." Persistent memory, spec-driven development, tasks with evidence, adversarial review.

Agile/Scrum and product certifications support the profile but are not the lead claim.

## Operating Context

- Visitors read on desktop (recruiters at work) and mobile (from LinkedIn).
- Content is evaluated alongside the CV PDF (`public/CV-Josep-Fernandez-Ortega-ES.pdf`, `-EN.pdf`, built from LaTeX in `cv/`) and the LinkedIn profile.
- Live at `https://fernandezjosep.dev`, deployed on Vercel.

## Capabilities and Constraints

- Single-page portfolio plus legal pages (privacy policy, terms of service).
- Sections: About/hero, Technical skills, Certifications, Professional experience, Case studies, Workflow, Applied AI, Contact.
- Contact form (React Hook Form + Zod) sends via Resend with Upstash rate limiting; the site must render without env vars.
- Light and dark themes.
- **Bilingual ES/EN is mandatory:** every piece of content exists in both `messages/es.json` and `messages/en.json`. Spanish is neutral/professional.
- **NDA:** client projects are described without client names or screenshots; case-study visuals are abstract diagrams.

## Brand Commitments

- Name: Josep Fernández Ortega. Role line: Full Stack Developer.
- Voice: direct, technical, honest about status (e.g. Adquira is "in development, shown with demo data, not in production yet").
- Portrait: `public/me.webp`.

## Evidence on Hand

- Experience: Createc Solution S.A (Aug 2023 – Jan 2024), PeopleApps (Feb 2024 – present).
- Case studies: Adquira (own multi-tenant B2B ordering platform, in development) and NDA enterprise cases.
- Certificates in `public/`: Scrum Master, Scrum Developer, Scrum Fundamentals, Product Owner intern, Angular Junior, Soporte Técnico, Informática Empresarial.
- CV PDFs in ES and EN.
- **Absent, never fabricate:** testimonials, client logos, impact metrics or numbers, named clients under NDA, production claims for Adquira.

## Product Principles

1. Proof over claims: every differentiator points to concrete work, a decision or an artifact.
2. Honesty is a feature: state status and confidentiality plainly instead of inflating.
3. Two exits, always close: the CV download and the contact form are reachable from anywhere.
4. Bilingual parity: no content ships in only one language.
5. The site itself demonstrates the craft it claims (architecture, design system, accessibility).

## Accessibility & Inclusion

WCAG 2.2 AA is the floor: text contrast 4.5:1, UI components 3:1, visible focus, keyboard-operable navigation and drawer, no horizontal scroll down to 320 px, `prefers-reduced-motion` respected. Verified with axe-core in both themes, both languages, desktop and mobile.
