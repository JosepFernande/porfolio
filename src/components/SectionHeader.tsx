import type { CSSProperties } from "react";
import Reveal from "./Reveal";
interface SectionHeaderProps {
    tag: string;
    title: string;
    accent?: string;
    description?: string;
    titleId?: string;
    index?: string;
    /** Single-column layout, for headers placed inside a narrow column. */
    stacked?: boolean;
}

export default function SectionHeader({
    tag,
    title,
    accent,
    description,
    titleId,
    index,
    stacked = false,
}: SectionHeaderProps) {
    return (
        <Reveal
            as="header"
            fade={false}
            className={`t-cascade grid grid-cols-1 gap-6 ${stacked ? "" : "lg:grid-cols-12 lg:gap-10 items-end"}`}
        >
            <div className={`flex flex-col gap-5 ${stacked ? "" : "lg:col-span-7"}`}>
                <p
                    style={{ "--d": "120ms" } as CSSProperties}
                    className="t-item ed-label text-primary flex items-center gap-3"
                >
                    {index ? <span aria-hidden="true">{index}</span> : null}
                    {index ? (
                        <span
                            aria-hidden="true"
                            style={{ "--d": "240ms" } as CSSProperties}
                            className="t-tick h-px w-10 bg-primary"
                        />
                    ) : null}
                    <span>{tag}</span>
                </p>
                <h2
                    id={titleId}
                    style={{ "--d": "260ms" } as CSSProperties}
                    className={`t-item leading-[0.98] text-gray-900 dark:text-white ${
                        stacked ? "text-4xl md:text-6xl" : "text-4xl md:text-6xl lg:text-7xl"
                    }`}
                >
                    {title}
                    {accent ? <em className="text-primary not-italic font-normal italic"> {accent}</em> : null}
                </h2>
            </div>
            {description ? (
                <p
                    style={{ "--d": "380ms" } as CSSProperties}
                    className={`t-item text-slate-600 dark:text-slate-300 text-base md:text-lg leading-relaxed ${
                        stacked ? "" : "lg:col-span-5"
                    }`}
                >
                    {description}
                </p>
            ) : null}
        </Reveal>
    );
}
