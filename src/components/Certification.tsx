"use client";
import {
  CERTIFICATION_FILTERS,
  CERTIFICATION_ICON_MAP,
  CERTIFICATIONS,
  type CertificationCategory,
} from "@/const/certifications.data";
import { ExpandLessOutlined, ExpandMoreOutlined, FileDownloadOutlined } from "@mui/icons-material";
import { useState, type CSSProperties } from "react";
import { useLocale, useTranslations } from "next-intl";
import { cvHref } from "@/const/cv";
import { raw } from "@/lib/i18n-helpers";
import SectionHeader from "./SectionHeader";

/** Rows shown before "show all": keeps the home page within its scan budget. */
const VISIBLE_ROWS = 4;

export default function Certification() {
  const t = useTranslations("Certifications");
  const locale = useLocale();
  const [filter, setFilter] = useState<CertificationCategory>("all");
  const [expanded, setExpanded] = useState(false);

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
  const hiddenCount = Math.max(filteredCertifications.length - VISIBLE_ROWS, 0);
  const visibleCertifications = expanded
    ? filteredCertifications
    : filteredCertifications.slice(0, VISIBLE_ROWS);

  return (
    <section className="w-full flex flex-col gap-8 md:gap-10">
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
        <ul id="certifications-list" key={filter}>
          {visibleCertifications.map((cert, i) => {
            const CardIcon = CERTIFICATION_ICON_MAP[cert.cardIconKey];
            const item = certItems[cert.id];

            return (
              <li
                key={cert.id}
                style={{ "--i": Math.min(i, 5) } as CSSProperties}
                className="t-rise group grid grid-cols-[3rem_minmax(0,1fr)] md:grid-cols-[6rem_minmax(0,1fr)_minmax(0,1fr)] gap-x-4 md:gap-x-8 gap-y-3 py-5 border-b border-slate-200 dark:border-slate-700"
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

                <div className="col-span-2 md:col-span-1 flex flex-col gap-4">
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

      <div className="flex flex-wrap items-center gap-3">
        {hiddenCount > 0 && (
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            aria-controls="certifications-list"
            className="ed-btn-ghost"
          >
            {expanded ? t("showLess") : t("showAll", { count: filteredCertifications.length })}
            {expanded ? (
              <ExpandLessOutlined className="text-base!" aria-hidden="true" />
            ) : (
              <ExpandMoreOutlined className="text-base!" aria-hidden="true" />
            )}
          </button>
        )}
        <a href={cvHref(locale)} download className="ed-btn">
          <FileDownloadOutlined />
          <span>{t("downloadFullCv")}</span>
        </a>
      </div>
    </section>
  );
}
