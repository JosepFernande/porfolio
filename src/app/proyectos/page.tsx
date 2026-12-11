import type { Metadata } from "next";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import CaseStudyList from "@/components/CaseStudyList";
import SectionHeader from "@/components/SectionHeader";
import { CASE_STUDIES } from "@/const/case-studies.data";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("ProjectsPage");
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: { canonical: "/proyectos" },
  };
}

export default async function ProjectsPage() {
  const locale = await getLocale();
  setRequestLocale(locale);
  const t = await getTranslations("ProjectsPage");

  return (
    <main id="inicio" className="relative w-full min-h-screen">
      <div className="max-w-300 w-full mx-auto px-6 md:px-10 py-20 md:py-28 flex flex-col gap-14">
        <SectionHeader
          level="h1"
          tag={t("tag")}
          title={t("title")}
          accent={t("accent")}
          description={t("description")}
          titleId="projects-title"
        />
        <section aria-labelledby="projects-title">
          <CaseStudyList studies={CASE_STUDIES} titleLevel="h2" />
        </section>
      </div>
    </main>
  );
}
