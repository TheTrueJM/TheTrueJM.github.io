import ProjectCard from "./ProjectCard";
import { Project } from "@/data/types";

interface ProjectSectionProps {
  projects: Project[];
}

export default function ProjectSection({ projects }: ProjectSectionProps) {
  return (
    <section id="projects" className="py-12">
      <div className="w-full px-6 md:px-10">
        {/* Section heading */}
        <div className="mb-6">
          <h2 className="font-headline font-semibold text-heading text-primary accent-line-animated pb-1.5 inline-block surface-transition">
            Projects
          </h2>
        </div>

        <div className="flex flex-col gap-16">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              project={project}
              isReversed={index % 2 !== 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
