"use client";

import { CalendarDays, Globe } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type { Project } from "@/data/projects";
import { ProjectImageViewer } from "@/components/projects/project-image-viewer";
import { Card } from "@/components/ui/card";
import { buttonClassName } from "@/components/ui/button";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const links = [
    { href: project.githubUrl, label: "View GitHub Repository", Icon: FaGithub },
    { href: project.liveUrl, label: "View Live Website", Icon: Globe },
  ];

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

        <div className="mt-5 flex items-center gap-3">
          {links.map(({ href, label, Icon }) =>
            href ? (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                title={label}
                aria-label={label}
                className={buttonClassName("icon")}
              >
                <Icon size={20} aria-hidden="true" />
              </a>
            ) : (
              <button
                key={label}
                type="button"
                disabled
                aria-label={label + " (unavailable)"}
                title={label + " (unavailable)"}
                className={buttonClassName("icon", "md", "pointer-events-none opacity-40")}
              >
                <Icon size={20} aria-hidden="true" />
              </button>
            ),
          )}
        </div>
      </div>
    </Card>
  );
}
