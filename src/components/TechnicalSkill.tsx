import type { CSSProperties } from "react";
import { TECHNICAL_SKILLS } from "@/const/technical-skills.data";
import SectionHeader from "./SectionHeader";
import { getTranslations } from "next-intl/server";
import { raw } from "@/lib/i18n-helpers";
import Reveal from "./Reveal";

export default async function TechnicalSkill() {
    const t = await getTranslations("TechnicalSkills");
    const items = raw<
        Record<
            string,
            {
                title: string;
                description: string;
                tags: Record<string, { label: string; level?: string }>;
            }
        >
    >(t, "items");
    return (
        <section aria-labelledby="habilidades-title" className="w-full flex flex-col gap-8 md:gap-10">
            <SectionHeader
                index="04"
                tag={t("tag")}
                title={t("title")}
                accent={t("accent")}
                description={t("description")}
                titleId="habilidades-title"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 md:gap-y-12">
                {TECHNICAL_SKILLS.map((skill, i) => {
                    const Icon = skill.icon;
                    const item = items[skill.id];

                    return (
                        <Reveal
                            as="article"
                            index={i % 4}
                            key={skill.id}
                            className="t-rule t-cascade [--rule-w:2px] [--rule-c:var(--color-gray-900)] dark:[--rule-c:var(--color-white)] group flex flex-col gap-3 md:gap-5 pt-5"
                        >
                            <div className="flex items-center justify-between text-primary">
                                <span className="ed-label">{String(i + 1).padStart(2, "0")}</span>
                                <Icon className="text-[28px]!" />
                            </div>

                            <div className="flex flex-col gap-2">
                                <h3 className="font-(family-name:--font-heading) text-3xl leading-tight text-gray-900 dark:text-white">
                                    {item?.title ?? skill.id}
                                </h3>
                                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                    {item?.description ?? ""}
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-2 mt-auto pt-2">
                                {skill.tags.map((tag, tagIndex) => {
                                    const tagData = item?.tags[tag.id];
                                    // Chips follow the card in: 300ms after it, 40ms apart, capped at 6 steps.
                                    const delay = 300 + Math.min(tagIndex, 6) * 40;
                                    return (
                                        <span
                                            key={tag.id}
                                            style={{ "--d": `${delay}ms` } as CSSProperties}
                                            className={`t-item ed-chip ${tag.highlight ? "ed-chip-accent" : ""}`}
                                        >
                                            {tagData?.label ?? tag.id}
                                            {tag.highlight && tagData?.level ? (
                                                <span className="uppercase">· {tagData.level}</span>
                                            ) : null}
                                        </span>
                                    );
                                })}
                            </div>
                        </Reveal>
                    );
                })}
            </div>
        </section>
    );
}
