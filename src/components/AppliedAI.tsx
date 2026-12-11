import {
  BalanceOutlined,
  CallSplitOutlined,
  DescriptionOutlined,
  ExtensionOutlined,
  FactCheckOutlined,
  PsychologyOutlined,
} from "@mui/icons-material";
import { getTranslations } from "next-intl/server";
import { raw } from "@/lib/i18n-helpers";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

// Order matches AppliedAI.items in messages/*.json
const ICONS = [
  PsychologyOutlined,
  DescriptionOutlined,
  FactCheckOutlined,
  BalanceOutlined,
  CallSplitOutlined,
  ExtensionOutlined,
];

interface AiItem {
  title: string;
  body: string;
  tags: string[];
}

export default async function AppliedAI() {
  const t = await getTranslations("AppliedAI");
  const items = raw<AiItem[]>(t, "items");

  return (
    <section aria-labelledby="ia-title" className="w-full flex flex-col gap-8 md:gap-10">
      <SectionHeader
        index="03"
        tag={t("tag")}
        title={t("title")}
        accent={t("accent")}
        description={t("description")}
        titleId="ia-title"
      />

      <Reveal className="border-l-2 border-primary bg-slate-100/70 dark:bg-slate-800/40 px-5 py-4">
        <p className="font-(family-name:--font-heading) text-2xl md:text-3xl leading-tight text-gray-900 dark:text-white">
          {t("principle")}
        </p>
      </Reveal>

      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8 md:gap-y-12">
        {items.map((item, i) => {
          const Icon = ICONS[i] ?? ExtensionOutlined;
          return (
            <Reveal
              as="li"
              key={item.title}
              index={i % 3}
              className="flex flex-col gap-3 md:gap-5 border-t-2 border-gray-900 dark:border-white pt-5"
            >
              <div className="flex items-center justify-between text-primary">
                <span className="ed-label">{String(i + 1).padStart(2, "0")}</span>
                <Icon aria-hidden="true" className="text-[28px]!" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-(family-name:--font-heading) text-3xl leading-tight text-gray-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.body}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 mt-auto pt-2">
                {item.tags.map((tag) => (
                  <span key={tag} className="ed-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
