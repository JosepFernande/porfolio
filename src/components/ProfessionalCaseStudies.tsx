import { ArrowForward } from "@mui/icons-material";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import CaseStudyList from "./CaseStudyList";
import SectionHeader from "./SectionHeader";
import { CASE_STUDIES, FEATURED_CASE_STUDIES } from "@/const/case-studies.data";

/** Home section: featured case studies only, with a link to the full list on /proyectos. */
export default async function ProfessionalCaseStudies() {
  const t = await getTranslations("ProfessionalCaseStudies");
  return (
    <section aria-labelledby="case-studies-title" className="w-full flex flex-col gap-8 md:gap-10">
      <SectionHeader
        index="01"
        tag={t("tag")}
        title={t("title")}
        accent={t("accent")}
        description={t("description")}
        titleId="case-studies-title"
      />

      <CaseStudyList studies={FEATURED_CASE_STUDIES} />

      <div className="flex justify-start border-t border-slate-200 dark:border-slate-700 pt-10">
        <Link href="/proyectos" className="ed-btn-ghost">
          {t("viewAll", { count: CASE_STUDIES.length })}
          <ArrowForward className="text-base!" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
