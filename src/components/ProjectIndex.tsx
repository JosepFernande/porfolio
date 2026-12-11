import { Add, LockOutlined } from "@mui/icons-material";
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

interface ProjectIndexProps {
  readonly studies: readonly CaseStudy[];
}

/**
 * Catalogue view for /proyectos: a two-column ruled grid of compact entries.
 * Context and impact stay visible; challenge and approach fold into a disclosure
 * so the index stays scannable as the list grows.
 */
export default async function ProjectIndex({ studies }: ProjectIndexProps) {
  const t = await getTranslations("ProfessionalCaseStudies");
  const tPage = await getTranslations("ProjectsPage");
  const tData = await getTranslations("DataCaseStudies");
  const items = raw<Record<string, CaseStudyCopy>>(t, "items");

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-14">
      {studies.map((item, index) => {
        const cs = items[item.id];
        return (
          <Reveal
            as="article"
            key={item.id}
            index={index % 2}
            className="group flex flex-col gap-6 py-10 border-t border-slate-200 dark:border-slate-700"
          >
            <div className="relative aspect-16/9 overflow-hidden">
              <CaseVisual
                variant={item.visual}
                label={cs?.imageAlt ?? ""}
                className="absolute inset-0 transition-transform duration-(--duration-very-slow) ease-(--ease-smooth-out) group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="ed-label text-primary">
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

            <h2 className="font-(family-name:--font-heading) text-3xl md:text-4xl leading-[1.05] text-gray-900 dark:text-white">
              {cs?.title ?? item.id}
            </h2>

            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{cs?.context}</p>

            <div className="border-l-2 border-primary pl-4">
              <p className="ed-label text-primary mb-2">{t("labels.impact")}</p>
              <p className="text-slate-700 dark:text-slate-300 text-sm md:text-base leading-relaxed">
                {cs?.impact}
              </p>
            </div>

            <details className="group/details border-t border-slate-200 dark:border-slate-700 pt-4">
              <summary className="ed-label flex items-center gap-2 cursor-pointer list-none text-slate-600 dark:text-slate-300 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary [&::-webkit-details-marker]:hidden">
                <Add
                  aria-hidden="true"
                  className="text-base! transition-transform duration-(--duration-fast) group-open/details:rotate-45"
                />
                {tPage("detailsToggle")}
              </summary>
              <dl className="mt-5 flex flex-col gap-5 text-sm md:text-base leading-relaxed">
                {(["challenge", "approach"] as const).map((field) => (
                  <div key={field}>
                    <dt className="ed-label mb-2 text-slate-500 dark:text-slate-300">
                      {t(`labels.${field}`)}
                    </dt>
                    <dd className="text-slate-700 dark:text-slate-300">{cs?.[field]}</dd>
                  </div>
                ))}
              </dl>
            </details>

            <div className="flex flex-wrap gap-2">
              {item.stack.map((stackId) => (
                <span key={stackId} className="ed-chip">
                  {raw<string>(tData, `stack.${stackId}`)}
                </span>
              ))}
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
