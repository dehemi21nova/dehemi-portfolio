"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import type { Project } from "@/data/projects";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectDetailsModal } from "@/components/projects/project-details-modal";

interface ProjectGridProps {
  projects: readonly Project[];
  emptyMessage?: string;
}

export function ProjectGrid({
  projects,
  emptyMessage = "No projects are available yet.",
}: ProjectGridProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      {projects.length === 0 ? (
        <div className="site-empty-state">
          {emptyMessage}
        </div>
      ) : (
        <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onViewDetails={setSelectedProject}
            />
          ))}
        </div>
      )}

      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailsModal
            key={selectedProject.id}
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}