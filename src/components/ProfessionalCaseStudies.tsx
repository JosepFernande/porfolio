import { LockOutlined } from "@mui/icons-material";
import SectionHeader from "./SectionHeader";
import CaseVisual, { type CaseVisualVariant } from "./CaseVisual";
import { getTranslations } from "next-intl/server";
import { raw } from "@/lib/i18n-helpers";
import Reveal from "./Reveal";

const CASE_STUDIES = [
  {
    id: "cs-adquira",
    visual: "tenant" as CaseVisualVariant,
    badge: "own" as const,
    stack: ["angular", "nestjs", "prisma", "postgresql", "multi-tenant", "tailwind", "jwt-auth"],
  },
  {
    id: "cs-peopleapps-maui-admin",
    visual: "admin" as CaseVisualVariant,
    badge: "nda" as const,
    stack: ["angular", "dotnet-maui", "javascript", "user-management", "notifications"],
  },
  {
    id: "cs-createc-medical-platform",
    visual: "medical" as CaseVisualVariant,
    badge: "nda" as const,
    stack: [
      "laravel",
      "livewire",
      "javascript",
      "mysql",
      "composer",
      "eloquent-orm",
    ],
  },
  {
    id: "cs-peopleapps-ecommerce-maps",
    visual: "commerce" as CaseVisualVariant,
    badge: "nda" as const,
    stack: ["angular", "javascript", "interactive-maps", "role-architecture", "operational-ux"],
  },
  {
    id: "cs-peopleapps-legacy-modernization",
    visual: "migration" as CaseVisualVariant,
    badge: "nda" as const,
    stack: ["angular", "razor", "javascript", "signals", "onpush", "lazy-loading", "zoneless"],
  },
  {
    id: "cs-design-system",
    visual: "tokens" as CaseVisualVariant,
    badge: "nda" as const,
    stack: ["angular", "design-tokens", "css-variables", "signals", "angular-cdk", "eslint-rules", "changesets"],
  },
];

export default async function ProfessionalCaseStudies() {
  const t = await getTranslations("ProfessionalCaseStudies");
  const tData = await getTranslations("DataCaseStudies");
  const items = raw<
    Record<
      string,
      {
        title: string;
        imageAlt: string;
        context: string;
        challenge: string;
        approach: string;
        impact: string;
      }
    >
  >(t, "items");
  const fields = ["context", "challenge", "approach", "impact"] as const;
  return (
    <section
      aria-labelledby="case-studies-title"
      className="w-full flex flex-col gap-14"
    >
      <SectionHeader
        index="04"
        tag={t("tag")}
        title={t("title")}
        accent={t("accent")}
        description={t("description")}
        titleId="case-studies-title"
      />

      <div className="flex flex-col">
        {CASE_STUDIES.map((item, index) => {
          const cs = items[item.id];
          return (
            <Reveal
              as="article"
              key={item.id}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-12 border-t border-slate-200 dark:border-slate-700 first:border-t-2 first:border-gray-900 dark:first:border-white"
            >
              <div className="lg:col-span-5 flex flex-col gap-6">
                <div className="flex items-start justify-between gap-4">
                  <span
                    aria-hidden="true"
                    className="font-(family-name:--font-heading) text-7xl leading-none text-primary"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.badge === "nda" ? (
                    <span className="ed-chip ed-chip-accent shrink-0">
                      <LockOutlined className="text-sm!" /> {t("ndaBadge")}
                    </span>
                  ) : (
                    <span className="ed-chip ed-chip-accent shrink-0">{t("ownBadge")}</span>
                  )}
                </div>
                <div className="relative aspect-4/3 overflow-hidden">
                  <CaseVisual
                    variant={item.visual}
                    label={cs?.imageAlt ?? ""}
                    className="absolute inset-0 transition-transform duration-(--duration-very-slow) ease-(--ease-smooth-out) group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col gap-8">
                <h3 className="font-(family-name:--font-heading) text-4xl md:text-5xl leading-[1.05] text-gray-900 dark:text-white">
                  {cs?.title ?? item.id}
                </h3>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 text-sm md:text-base leading-relaxed">
                  {fields.map((field) => (
                    <div
                      key={field}
                      className="border-t border-slate-200 dark:border-slate-700 pt-3"
                    >
                      <dt
                        className={`ed-label mb-2 ${
                          field === "impact" ? "text-primary" : "text-slate-500 dark:text-slate-300"
                        }`}
                      >
                        {t(`labels.${field}`)}
                      </dt>
                      <dd className="text-slate-700 dark:text-slate-300">
                        {cs?.[field] ?? ""}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="flex flex-wrap gap-2">
                  {item.stack.map((stackId) => (
                    <span key={stackId} className="ed-chip">
                      {raw<string>(tData, `stack.${stackId}`)}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
