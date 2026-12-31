import Hero from "@/components/Hero";
import About from "@/components/About";
import ProjectSection from "@/components/ProjectSection";
import SkillsSection from "@/components/SkillsSection";
import TimelineSection from "@/components/TimelineSection";
import AchievementsSection from "@/components/AchievementsSection";
import Footer from "@/components/Footer";
import BackgroundOverlay from "@/components/BackgroundOverlay";
import Reveal from "@/components/Reveal";

import { HERO_DATA, ABOUT_DATA, PROJECTS_DATA, SKILLS_DATA, EDUCATION_DATA, ACHIEVEMENTS_DATA, EXPERIENCE_DATA, FOOTER_DATA } from "@/data/content";

export default function Home() {
  return (
    <div id="main" className="min-h-screen bg-background theme-transition">
      {/* Hero */}
      <section
        id="hero"
        className="relative bg-surface-container-highest px-6 md:px-12"
      >
        <BackgroundOverlay />
        <Reveal>
          <Hero {...HERO_DATA} />
        </Reveal>
      </section>

      {/* About Me */}
      <section id="about" className="px-6 md:px-12">
        <div className="max-w-container-max mx-auto">
          <Reveal>
            <About {...ABOUT_DATA} />
          </Reveal>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-6 md:px-12">
        <div className="max-w-container-max mx-auto">
          <Reveal>
            <ProjectSection projects={PROJECTS_DATA} />
          </Reveal>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="px-6 md:px-12">
        <div className="max-w-container-max mx-auto">
          <Reveal>
            <SkillsSection categories={SKILLS_DATA} />
          </Reveal>
        </div>
      </section>
      
      {/* Experience */}
      <section id="experience" className="px-6 md:px-12">
        <div className="max-w-container-max mx-auto">
          <Reveal>
            <TimelineSection title="Experience" items={EXPERIENCE_DATA} />
          </Reveal>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="px-6 md:px-12">
        <div className="max-w-container-max mx-auto">
          <Reveal>
            <TimelineSection title="Education" items={EDUCATION_DATA} />
          </Reveal>
        </div>
      </section>

      {/* Achievements */}
      <section id="achievements" className="px-6 md:px-12">
        <div className="max-w-container-max mx-auto">
          <Reveal>
            <AchievementsSection items={ACHIEVEMENTS_DATA} />
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <section
        id="contact"
        className="relative bg-accent-border px-6 md:px-12"
      >
        <div className="max-w-container-max mx-auto">
          <BackgroundOverlay />
          <Reveal>
            <Footer {...FOOTER_DATA} />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
