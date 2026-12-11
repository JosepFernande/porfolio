import {
    AdsClickOutlined,
    Diversity3Outlined,
    RocketLaunchOutlined,
    SyncOutlined,
} from "@mui/icons-material";
import CaseVisual from "./CaseVisual";
import SectionHeader from "./SectionHeader";
import { getTranslations } from "next-intl/server";
import { TOOL_ICON_MAP } from "@/const/workflow.data";
import { raw } from "@/lib/i18n-helpers";
import Reveal from "./Reveal";

export default async function WorkFlow() {
    const t = await getTranslations("WorkFlow");
    const teamTools = raw<{ iconKey: string; label: string }[]>(t, "team.tools");

    const stepClass =
        "group flex flex-col gap-3 md:gap-4 border-t-2 border-gray-900 dark:border-white pt-5";
    const titleClass =
        "font-(family-name:--font-heading) text-3xl md:text-4xl leading-tight text-gray-900 dark:text-white";
    const bodyClass =
        "text-slate-600 dark:text-slate-300 text-base leading-relaxed";

    return (
        <section aria-labelledby="workflow-title" className="w-full flex flex-col gap-8 md:gap-10">
            <SectionHeader
                index="05"
                tag={t("tag")}
                title={t("title")}
                accent={t("accent")}
                description={t("description")}
                titleId="workflow-title"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 md:gap-y-14">
                <Reveal as="article" index={0} className={stepClass}>
                    <div className="flex items-center justify-between text-primary">
                        <span className="ed-label">01</span>
                        <SyncOutlined />
                    </div>
                    <div className="flex items-start justify-between gap-4">
                        <h3 className={titleClass}>{t("agile.title")}</h3>
                        <span className="ed-chip ed-chip-accent shrink-0">{t("agile.badge")}</span>
                    </div>
                    <p className="ed-label text-primary">{t("agile.subtitle")}</p>
                    <p className={bodyClass}>{t("agile.body")}</p>
                    <div className="relative w-full h-40 overflow-hidden hidden md:block">
                        <CaseVisual variant="cycle" label={t("agile.imageAlt")} className="absolute inset-0" />
                    </div>
                </Reveal>

                <Reveal as="article" index={1} className={stepClass}>
                    <div className="flex items-center justify-between text-primary">
                        <span className="ed-label">02</span>
                        <AdsClickOutlined />
                    </div>
                    <div className="flex items-start justify-between gap-4">
                        <h3 className={titleClass}>{t("objectives.title")}</h3>
                        <span className="ed-chip shrink-0">{t("objectives.badge")}</span>
                    </div>
                    <p className={bodyClass}>
                        {t.rich("objectives.body", {
                            primary: (chunks) => <span className="text-primary font-semibold">{chunks}</span>,
                        })}
                    </p>
                </Reveal>

                <Reveal as="article" index={0} className={stepClass}>
                    <div className="flex items-center justify-between text-primary">
                        <span className="ed-label">03</span>
                        <RocketLaunchOutlined />
                    </div>
                    <h3 className={titleClass}>{t("cicd.title")}</h3>
                    <p className={bodyClass}>{t("cicd.body")}</p>
                </Reveal>

                <Reveal as="article" index={1} className={stepClass}>
                    <div className="flex items-center justify-between text-primary">
                        <span className="ed-label">04</span>
                        <Diversity3Outlined />
                    </div>
                    <h3 className={titleClass}>{t("team.title")}</h3>
                    <p className={bodyClass}>{t("team.body")}</p>
                    <ul className="flex flex-wrap gap-2">
                        {teamTools.map((tool) => (
                            <li key={tool.iconKey} className="ed-chip">
                                {TOOL_ICON_MAP[tool.iconKey]}
                                {tool.label}
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </div>
        </section>
    );
}
