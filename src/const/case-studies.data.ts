import type { CaseVisualVariant } from "@/components/CaseVisual";

/**
 * Single source of truth for case studies. Copy lives in messages/*.json under
 * ProfessionalCaseStudies.items[id]; stack labels under DataCaseStudies.stack.
 *
 * Order is the display order on both the home and /proyectos.
 * `featured` entries are the ones shown on the home; the rest live only on /proyectos.
 */
export interface CaseStudy {
  readonly id: string;
  readonly visual: CaseVisualVariant;
  readonly badge: "own" | "nda";
  readonly featured: boolean;
  readonly stack: readonly string[];
}

export const CASE_STUDIES: readonly CaseStudy[] = [
  {
    id: "cs-adquira",
    visual: "tenant",
    badge: "own",
    featured: true,
    stack: ["angular", "nestjs", "prisma", "postgresql", "multi-tenant", "tailwind", "jwt-auth"],
  },
  {
    id: "cs-peopleapps-maui-admin",
    visual: "admin",
    badge: "nda",
    featured: true,
    stack: ["angular", "dotnet-maui", "javascript", "user-management", "notifications"],
  },
  {
    id: "cs-createc-medical-platform",
    visual: "medical",
    badge: "nda",
    featured: true,
    stack: ["laravel", "livewire", "javascript", "mysql", "composer", "eloquent-orm"],
  },
  {
    id: "cs-peopleapps-ecommerce-maps",
    visual: "commerce",
    badge: "nda",
    featured: false,
    stack: ["angular", "javascript", "interactive-maps", "role-architecture", "operational-ux"],
  },
  {
    id: "cs-peopleapps-legacy-modernization",
    visual: "migration",
    badge: "nda",
    featured: false,
    stack: ["angular", "razor", "javascript", "signals", "onpush", "lazy-loading", "zoneless"],
  },
  {
    id: "cs-design-system",
    visual: "tokens",
    badge: "nda",
    featured: false,
    stack: ["angular", "design-tokens", "css-variables", "signals", "angular-cdk", "eslint-rules", "changesets"],
  },
];

export const FEATURED_CASE_STUDIES = CASE_STUDIES.filter((study) => study.featured);
