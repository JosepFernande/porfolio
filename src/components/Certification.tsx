"use client";
import {
  CERTIFICATION_FILTERS,
  CERTIFICATION_ICON_MAP,
  CERTIFICATIONS,
  type CertificationCategory,
} from "@/const/certifications.data";
import { FileDownloadOutlined } from "@mui/icons-material";
import { useState, type CSSProperties } from "react";
import { useLocale, useTranslations } from "next-intl";
import { cvHref } from "@/const/cv";
import { raw } from "@/lib/i18n-helpers";
import SectionHeader from "./SectionHeader";

export default function Certification() {
  const t = useTranslations("Certifications");
  const locale = useLocale();
  const [filter, setFilter] = useState<CertificationCategory>("all");

  const certItems = raw<
    Record<
      string,
      { title: string; issuer: string; description: string; tags: string[] }
    >
  >(t, "items");

  const filteredCertifications =
    filter === "all"
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.category === filter);

  return (
    <section className="w-full flex flex-col gap-14">
      <SectionHeader
        index="06"
        tag={t("tag")}
        title={t("title")}
        accent={t("accent")}
        description={t("description")}
        titleId="certificaciones-title"
      />

      <div>
        {/* Filters */}
        <div role="group" className="flex gap-x-6 gap-y-2 mb-2 flex-wrap border-b border-slate-200 dark:border-slate-700">
          {CERTIFICATION_FILTERS.map(({ id, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              aria-pressed={filter === id}
              className={`-mb-px flex h-11 items-center gap-x-2 border-b-2 px-1 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                filter === id
                  ? "border-primary text-primary"
                  : "border-transparent text-slate-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              <Icon className="text-[18px]!" />
              <span>{t(`filters.${id}`)}</span>
            </button>
          ))}
        </div>

        {/* Ledger */}
        <ul key={filter}>
          {filteredCertifications.map((cert, i) => {
            const CardIcon = CERTIFICATION_ICON_MAP[cert.cardIconKey];
            const item = certItems[cert.id];

            return (
              <li
                key={cert.id}
                style={{ "--i": Math.min(i, 5) } as CSSProperties}
                className="t-rise group grid grid-cols-1 md:grid-cols-[6rem_minmax(0,1fr)_minmax(0,1fr)] gap-x-8 gap-y-3 py-7 border-b border-slate-200 dark:border-slate-700"
              >
                <p className="ed-label text-primary pt-1.5">{cert.year}</p>

                <div className="flex min-w-0 items-start gap-4">
                  <span className="mt-1 text-slate-500 dark:text-slate-300 shrink-0">
                    {CardIcon && <CardIcon className="text-[24px]!" />}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-(family-name:--font-heading) text-2xl md:text-3xl leading-tight wrap-break-word text-gray-900 dark:text-white">
                      {item?.title ?? cert.id}
                    </h3>
                    <p className="ed-label text-slate-500 dark:text-slate-300 mt-2">
                      {item?.issuer ?? ""}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item?.description ?? ""}
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {item?.tags.map((tag) => (
                      <span key={tag} className="ed-chip">
                        {tag}
                      </span>
                    ))}
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        className="ml-auto text-primary text-sm font-semibold underline underline-offset-4 hover:no-underline"
                      >
                        {t("viewCredential")}
                      </a>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div>
        <a href={cvHref(locale)} download className="ed-btn">
          <FileDownloadOutlined />
          <span>{t("downloadFullCv")}</span>
        </a>
      </div>
    </section>
  );
}
