import { LockOutlined, TrendingUpOutlined } from "@mui/icons-material";
import SectionHeader from "./SectionHeader";
import { getTranslations } from "next-intl/server";
import { raw } from "@/lib/i18n-helpers";
import Reveal from "./Reveal";

const PROFESSIONAL_EXPERIENCES = [
  {
    id: "createc-1",
    stack: [
      "Laravel",
      "Livewire",
      "JavaScript",
      "MySQL",
      "Composer",
      "Eloquent ORM",
    ],
  },
  {
    id: "peopleapps-2",
    stack: [
      "Angular",
      "Razor",
      "JavaScript",
      ".NET MAUI",
      "Signals",
      "OnPush",
      "Lazy Loading",
      "Zoneless",
    ],
  },
];

export default async function ProfessionalExperience() {
  const t = await getTranslations("ProfessionalExperience");
  const items = raw<
    Record<
      string,
      {
        title: string;
        company: string;
        period: string;
        summary: string;
        bullets: string[];
      }
    >
  >(t, "items");
  return (
    <section
      aria-labelledby="experiencia-title"
      className="w-full flex flex-col gap-8 md:gap-10"
    >
      <SectionHeader
        index="02"
        tag={t("tag")}
        title={t("title")}
        accent={t("accent")}
        description={t("description")}
        titleId="experiencia-title"
      />

      <div
        role="note"
        aria-label={t("ndaAriaLabel")}
        className="border-l-2 border-primary bg-slate-100/70 dark:bg-slate-800/40 px-5 py-4 flex items-start gap-4"
      >
        <LockOutlined className="text-primary mt-0.5 shrink-0" />
        <div className="flex flex-col gap-1">
          <p className="ed-label text-primary">{t("ndaTitle")}</p>
          <p className="text-sm md:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {t("ndaBody")}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-10 md:gap-y-14">
        {PROFESSIONAL_EXPERIENCES.map((exp, i) => {
          const item = items[exp.id];
          return (
            <Reveal
              as="article"
              index={i % 2}
              key={exp.id}
              className="t-rule [--rule-w:2px] [--rule-c:var(--color-gray-900)] dark:[--rule-c:var(--color-white)] flex flex-col justify-between gap-8 pt-6"
            >
              <div className="flex flex-col gap-3 md:gap-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="ed-label text-primary">{item?.company ?? ""}</p>
                  <p className="ed-label text-slate-500 dark:text-slate-300">{item?.period ?? ""}</p>
                </div>
                <h3 className="font-(family-name:--font-heading) text-3xl md:text-4xl leading-tight text-gray-900 dark:text-white">
                  {item?.title ?? exp.id}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item?.summary ?? ""}
                </p>
                <ul className="divide-y divide-slate-200 dark:divide-slate-700 border-y border-slate-200 dark:border-slate-700">
                  {item?.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 py-3 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <TrendingUpOutlined className="text-primary text-[18px]! mt-0.5 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2">
                {exp.stack.map((tech) => (
                  <span key={tech} className="ed-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
