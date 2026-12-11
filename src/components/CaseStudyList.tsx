import { LockOutlined } from "@mui/icons-material";
import { getTranslations } from "next-intl/server";
import CaseVisual from "./CaseVisual";
import Reveal from "./Reveal";
import { raw } from "@/lib/i18n-helpers";
import type { CaseStudy } from "@/const/case-studies.data";

interface CaseStudyCopy {
  title: string;
  imageAlt: string;
  context: string;
  challenge: string;
  approach: string;
  impact: string;
}

interface CaseStudyListProps {
  readonly studies: readonly CaseStudy[];
  /** h3 under a home section's h2; h2 when the list sits under a page h1. */
  readonly titleLevel?: "h2" | "h3";
}

const FIELDS = ["context", "challenge", "approach", "impact"] as const;

export default async function CaseStudyList({ studies, titleLevel = "h3" }: CaseStudyListProps) {
  const t = await getTranslations("ProfessionalCaseStudies");
  const tData = await getTranslations("DataCaseStudies");
  const items = raw<Record<string, CaseStudyCopy>>(t, "items");
  const Title = titleLevel;

  return (
    <div className="flex flex-col">
      {studies.map((item, index) => {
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
              <Title className="font-(family-name:--font-heading) text-4xl md:text-5xl leading-[1.05] text-gray-900 dark:text-white">
                {cs?.title ?? item.id}
              </Title>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 text-sm md:text-base leading-relaxed">
                {FIELDS.map((field) => (
                  <div key={field} className="border-t border-slate-200 dark:border-slate-700 pt-3">
                    <dt
                      className={`ed-label mb-2 ${
                        field === "impact" ? "text-primary" : "text-slate-500 dark:text-slate-300"
                      }`}
                    >
                      {t(`labels.${field}`)}
                    </dt>
                    <dd className="text-slate-700 dark:text-slate-300">{cs?.[field] ?? ""}</dd>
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
  );
}
