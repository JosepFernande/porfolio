import AboutMe from "@/components/AboutMe";
import AppliedAI from "@/components/AppliedAI";
import Certification from "@/components/Certification";
import ContactMe from "@/components/ContactMe";
import ProfessionalCaseStudies from "@/components/ProfessionalCaseStudies";
import ProfessionalExperience from "@/components/ProfessionalExperience";
import TechnicalSkill from "@/components/TechnicalSkill";
import WorkFlow from "@/components/WorkFlow";

const SECTION = "py-20 md:py-28 border-t border-slate-200 dark:border-slate-700";

export default function HomePage() {
  return (
    <main id="inicio" className="relative w-full min-h-screen">
      <div className="max-w-300 w-full mx-auto px-6 md:px-10">
        <AboutMe />
        <div id="habilidades" className={SECTION}>
          <TechnicalSkill />
        </div>
        <div id="certificaciones" className={SECTION}>
          <Certification />
        </div>
        <div id="experiencia" className={SECTION}>
          <ProfessionalExperience />
        </div>
        <div id="case-studies" className={SECTION}>
          <ProfessionalCaseStudies />
        </div>
        <div id="workflow" className={SECTION}>
          <WorkFlow />
        </div>
        <div id="ia" className={SECTION}>
          <AppliedAI />
        </div>
        <div id="contacto" className={SECTION}>
          <ContactMe />
        </div>
      </div>
    </main>
  );
}
