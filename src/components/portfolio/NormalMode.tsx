import HeroSection from "@/components/hero/HeroSection";
import AboutSection from "@/components/about/AboutSection";
import ProjectsSection from "@/components/projects/ProjectsSection";
import SkillsSection from "@/components/skills/SkillsSection";
import ExperienceSection from "@/components/experience/ExperienceSection";
import AchievementsSection from "@/components/achievements/AchievementsSection";
import EducationSection from "@/components/education/EducationSection";
import ContactSection from "@/components/contact/ContactSection";
import Footer from "@/components/layout/Footer";

interface NormalModeProps {
  onOpenTerminal?: () => void;
  onOpenResume: () => void;
}

const NormalMode = ({ onOpenTerminal, onOpenResume }: NormalModeProps) => {
  return (
    <main className="relative z-10">
      <HeroSection onOpenResume={onOpenResume} />

      <div className="relative z-20 bg-[var(--color-bg)]">
        <AboutSection onOpenResume={onOpenResume} />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <AchievementsSection />
        <EducationSection />
        <ContactSection />
        <Footer onOpenTerminal={onOpenTerminal} />
      </div>
    </main>
  );
};

export default NormalMode;
