import { NavBar } from "@/src/components/NavBar";
import { Hero } from "@/src/components/Hero";
import { AboutSection } from "@/src/components/AboutSection";
import { SkillsSection } from "@/src/components/SkillsSection";
import { ProjectsSection } from "@/src/components/ProjectsSection";
import { ContactSection } from "@/src/components/ContactSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f1f3f9] text-zinc-900">
      <NavBar />
      <Hero />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  );
}
