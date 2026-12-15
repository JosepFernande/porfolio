import { EastOutlined, FileDownloadOutlined } from "@mui/icons-material";
import { Angular, NestJS, PostgreSQL, Prisma, TypeScript } from "developer-icons";
import Image from "next/image";
import type { CSSProperties } from "react";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { cvHref } from "@/const/cv";

export default async function AboutMe() {
  const t = await getTranslations("AboutMe");
  const locale = await getLocale();
  // The stack Josep is hired for (PRODUCT.md): keep in sync with the CV.
  const habilities = [
    { htitle: "Angular", HIcon: Angular },
    { htitle: "NestJS", HIcon: NestJS },
    { htitle: "TypeScript", HIcon: TypeScript },
    { htitle: "Prisma", HIcon: Prisma },
    { htitle: "PostgreSQL", HIcon: PostgreSQL },
  ];

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center pt-10 md:pt-16 pb-8 md:pb-12">
      <div className="lg:col-span-7 flex flex-col gap-8 order-2 lg:order-1">
        <p style={{ "--i": 0 } as CSSProperties} className="t-rise ed-label text-primary flex items-center gap-3">
          <span aria-hidden="true" className="h-px w-10 bg-primary" />
          {t("tag")}
        </p>

        <h1 style={{ "--i": 1 } as CSSProperties} className="t-rise text-6xl md:text-7xl xl:text-8xl leading-[0.95] text-gray-900 dark:text-white">
          {t.rich("greeting", {
            br: () => <br className="hidden md:block" />,
          })}{" "}
          <em className="text-primary">Josep Fernández</em>
        </h1>

        <h2 style={{ "--i": 2 } as CSSProperties} className="t-rise ed-label text-slate-600 dark:text-slate-300 text-sm!">
          {t("role")}
        </h2>

        <div style={{ "--i": 3 } as CSSProperties} className="t-rise max-w-2xl space-y-4 text-base md:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          <p>
            {t.rich("bio1", {
              strong: (chunks) => (
                <strong className="text-gray-900 dark:text-white font-semibold">
                  {chunks}
                </strong>
              ),
            })}
          </p>
          <p>
            {t.rich("bio2", {
              primary: (chunks) => (
                <span className="text-primary font-medium">{chunks}</span>
              ),
              strong: (chunks) => <strong>{chunks}</strong>,
            })}
          </p>
        </div>

        <div style={{ "--i": 4 } as CSSProperties} className="t-rise flex flex-col sm:flex-row gap-3">
          <a href={cvHref(locale)} download className="ed-btn">
            <FileDownloadOutlined />
            {t("downloadCv")}
          </a>
          <Link href="#case-studies" className="ed-btn-ghost">
            {t("viewProjects")}
            <EastOutlined className="text-xl!" />
          </Link>
        </div>
      </div>

      <div style={{ "--i": 2 } as CSSProperties} className="t-rise group lg:col-span-5 order-1 lg:order-2 relative max-w-60 sm:max-w-md w-full mx-auto lg:max-w-none">
        {/* Offset frame: on hover it closes in on the photo (16px → 10px). */}
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-4 translate-y-4 border border-primary transition-transform duration-(--duration-medium) ease-(--ease-smooth-out) group-hover:translate-x-2.5 group-hover:translate-y-2.5"
        />
        <div className="relative aspect-4/5 overflow-hidden bg-slate-100 dark:bg-slate-800">
          <Image
            src="/me.webp"
            alt={t("photoAlt")}
            fill
            priority
            sizes="(max-width: 1024px) 448px, 480px"
            className="object-cover transition-transform duration-(--duration-very-slow) ease-(--ease-smooth-out) group-hover:scale-[1.03]"
          />
        </div>
      </div>

      <div className="lg:col-span-12 order-3 border-t border-slate-200 dark:border-slate-700 py-5 flex flex-wrap items-center gap-x-10 gap-y-4">
        <p className="ed-label text-slate-500 dark:text-slate-300">
          {t("focusLabel")} — <span className="text-gray-900 dark:text-white">{t("focusValue")}</span>
        </p>
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {habilities.map(({ htitle, HIcon }) => (
            <li key={htitle} className="flex items-center gap-2 text-sm font-medium text-gray-900 dark:text-white">
              <HIcon size={20} />
              {htitle}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
