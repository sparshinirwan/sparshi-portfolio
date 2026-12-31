import { AboutSection } from "@/components/AboutSection";
import { AchievementsSection } from "@/components/AchievementsSection";
import { ContactFooter } from "@/components/ContactFooter";
import { ExperienceSection } from "@/components/ExperienceSection";
import { HeroSection } from "@/components/HeroSection";
import {
  MotionProvider,
  ScrollProgressRule,
} from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ResearchSection } from "@/components/ResearchSection";

export default function HomePage() {
  return (
    <MotionProvider>
      <ScrollProgressRule />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ResearchSection />
        <ExperienceSection />
        <AchievementsSection />
      </main>
      <ContactFooter />
    </MotionProvider>
  );
}
