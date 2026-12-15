import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/config";
import { localizedMetadata } from "@/i18n/metadata";
import ProjectIndex from "@/components/ProjectIndex";
import Reveal from "@/components/Reveal";
import { CASE_STUDIES } from "@/const/case-studies.data";

type PageProps = Readonly<{ params: Promise<{ locale: string }> }>;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "ProjectsPage" });
  const title = t("metaTitle");
  const description = t("metaDescription");
  return { title, description, ...localizedMetadata("/proyectos", locale, { title, description }) };
}

export default async function ProjectsPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("ProjectsPage");

  const own = CASE_STUDIES.filter((study) => study.badge === "own").length;
  const stats = t("stats", {
    total: CASE_STUDIES.length,
    own,
    client: CASE_STUDIES.length - own,
  });

  return (
    <main id="inicio" className="relative w-full min-h-screen">
      <div className="max-w-300 w-full mx-auto px-6 md:px-10 pt-16 md:pt-24 pb-20 md:pb-28">
        {/* Masthead: the index page opens like a supplement cover, not like a home section */}
        <Reveal as="header" className="flex flex-col">
          <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4">
            <p className="ed-label text-primary">{t("tag")}</p>
            <p className="ed-label text-slate-500 dark:text-slate-300">{stats}</p>
          </div>
          <div className="border-t-2 border-gray-900 dark:border-white" />
          <h1
            id="projects-title"
            className="pt-8 text-6xl md:text-8xl xl:text-9xl leading-[0.9] text-gray-900 dark:text-white"
          >
            {t("title")}
            <em className="text-primary not-italic font-normal italic"> {t("accent")}</em>
          </h1>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-10">
            <p className="lg:col-start-6 lg:col-span-7 text-slate-600 dark:text-slate-300 text-base md:text-lg leading-relaxed">
              {t("description")}
            </p>
          </div>
        </Reveal>

        <section aria-labelledby="projects-title" className="mt-16 md:mt-20">
          <ProjectIndex studies={CASE_STUDIES} />
        </section>
      </div>
    </main>
  );
}
