import { setRequestLocale } from "next-intl/server";
import AboutMe from "@/components/AboutMe";
import AppliedAI from "@/components/AppliedAI";
import Certification from "@/components/Certification";
import ContactMe from "@/components/ContactMe";
import ProfessionalCaseStudies from "@/components/ProfessionalCaseStudies";
import ProfessionalExperience from "@/components/ProfessionalExperience";
import Reveal from "@/components/Reveal";
import TechnicalSkill from "@/components/TechnicalSkill";
import WorkFlow from "@/components/WorkFlow";

// The top hairline is a .t-rule: it draws left to right as each section arrives.
const SECTION =
  "t-rule py-12 md:py-16 [--rule-c:var(--color-slate-200)] dark:[--rule-c:var(--color-slate-700)]";

export default async function HomePage({
  params,
}: Readonly<{ params: Promise<{ locale: string }> }>) {
  setRequestLocale((await params).locale);
  return (
    <main id="inicio" className="relative w-full min-h-screen">
      <div className="max-w-300 w-full mx-auto px-6 md:px-10">
        <AboutMe />
        <Reveal id="case-studies" fade={false} className={SECTION}>
          <ProfessionalCaseStudies />
        </Reveal>
        <Reveal id="experiencia" fade={false} className={SECTION}>
          <ProfessionalExperience />
        </Reveal>
        <Reveal id="ia" fade={false} className={SECTION}>
          <AppliedAI />
        </Reveal>
        <Reveal id="habilidades" fade={false} className={SECTION}>
          <TechnicalSkill />
        </Reveal>
        <Reveal id="workflow" fade={false} className={SECTION}>
          <WorkFlow />
        </Reveal>
        <Reveal id="certificaciones" fade={false} className={SECTION}>
          <Certification />
        </Reveal>
        <Reveal id="contacto" fade={false} className={SECTION}>
          <ContactMe />
        </Reveal>
      </div>
    </main>
  );
}
