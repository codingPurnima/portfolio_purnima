import React from "react";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function SelectedProjects() {
  return (
    <section
      id="projects"
      className="py-16 sm:py-20 border-b border-neutral-200/80 dark:border-neutral-800/80 overflow-x-clip"
    >
      <SectionHeading
        number="01"
        title="Selected Projects"
        subtitle="Real-world applications and game engines built with clear constraints, concrete architectures, and production release configurations."
      />

      <div className="grid grid-cols-1 gap-10">
        {projects.map((project, idx) => (
          <ProjectCard key={project.id} project={project} index={idx} />
        ))}
      </div>
    </section>
  );
}
