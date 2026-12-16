"use client";

import { CalendarDays, Info } from "lucide-react";
import type { Project } from "@/data/projects";
import { ProjectImageViewer } from "@/components/projects/project-image-viewer";
import { Card } from "@/components/ui/card";
import { buttonClassName } from "@/components/ui/button";

interface ProjectCardProps {
  project: Project;
  onViewDetails: (project: Project) => void;
}

export function ProjectCard({
  project,
  onViewDetails,
}: ProjectCardProps) {
  return (
    <Card as="article" variant="interactive" className="group flex h-full flex-col overflow-hidden p-0">
      <div className="relative p-3 pb-0">
        <ProjectImageViewer
          src={project.image}
          alt={`${project.title} project screenshot`}
          className="rounded-[13px]"
        />
        <span className="site-badge absolute left-6 top-6 px-3 py-1 text-xs font-medium">
          {project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-bold leading-snug text-foreground sm:text-2xl">
          {project.title}
        </h3>

        {project.duration && (
          <p className="mt-3 flex items-center gap-2 text-sm text-muted">
            <CalendarDays size={16} aria-hidden="true" />
            <span>{project.duration}</span>
          </p>
        )}

        <p className="mt-4 line-clamp-3 flex-1 text-sm leading-relaxed text-secondary sm:text-[15px]">
          {project.description}
        </p>

        <button
          type="button"
          onClick={() => onViewDetails(project)}
          className={buttonClassName("outline", "sm", "mt-5 w-fit")}
        >
          <Info size={17} aria-hidden="true" />
          View Details
        </button>
      </div>
    </Card>
  );
}