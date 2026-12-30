import type { Project } from "@/data/projects";
import { ProjectCard } from "@/components/projects/project-card";

interface ProjectGridProps {
  projects: readonly Project[];
  emptyMessage?: string;
}

export function ProjectGrid({
  projects,
  emptyMessage = "No projects are available yet.",
}: ProjectGridProps) {
  if (!projects.length) {
    return <div className="site-empty-state">{emptyMessage}</div>;
  }

  return (
    <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
