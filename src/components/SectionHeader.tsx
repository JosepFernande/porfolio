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
    /** Heading level: h2 for home sections, h1 when the header opens its own page. */
    level?: "h1" | "h2";
}

export default function SectionHeader({
    tag,
    title,
    accent,
    description,
    titleId,
    index,
    stacked = false,
    level = "h2",
}: SectionHeaderProps) {
    const Heading = level;
    return (
        <Reveal
            as="header"
            className={`grid grid-cols-1 gap-6 ${stacked ? "" : "lg:grid-cols-12 lg:gap-10 items-end"}`}
        >
            <div className={`flex flex-col gap-5 ${stacked ? "" : "lg:col-span-7"}`}>
                <p className="ed-label text-primary flex items-center gap-3">
                    {index ? <span aria-hidden="true">{index}</span> : null}
                    {index ? <span aria-hidden="true" className="h-px w-10 bg-primary" /> : null}
                    <span>{tag}</span>
                </p>
                <Heading
                    id={titleId}
                    className={`leading-[0.98] text-gray-900 dark:text-white ${
                        stacked ? "text-5xl md:text-6xl" : "text-5xl md:text-6xl lg:text-7xl"
                    }`}
                >
                    {title}
                    {accent ? <em className="text-primary not-italic font-normal italic"> {accent}</em> : null}
                </Heading>
            </div>
            {description ? (
                <p
                    className={`text-slate-600 dark:text-slate-300 text-base md:text-lg leading-relaxed ${
                        stacked ? "" : "lg:col-span-5"
                    }`}
                >
                    {description}
                </p>
            ) : null}
        </Reveal>
    );
}
