import ProjectCard from "./ProjectCard";
import type { Project } from "@/lib/projects-data";

interface ProjectsGridProps {
  projects: Project[];
}

/** Responzivan grid svih projekata (mobile-first: 1 → 2 → 3 kolone). */
export default function ProjectsGrid({ projects }: ProjectsGridProps) {
  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <li key={project.slug}>
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  );
}
