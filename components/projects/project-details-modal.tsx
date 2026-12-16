"use client";

import { useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import type { Project } from "@/data/projects";
import { ProjectDetails } from "@/components/projects/project-details";
import { Button } from "@/components/ui/button";
import { motionTiming } from "@/components/ui/motion";

interface ProjectDetailsModalProps {
  project: Project;
  onClose: () => void;
}

export function ProjectDetailsModal({
  project,
  onClose,
}: ProjectDetailsModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = prefersReducedMotion !== false;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : motionTiming.quick }}
    >
      <button
        type="button"
        aria-label="Close project details"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/80 backdrop-blur-sm"
      />

      <motion.section
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-details-title"
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.99 }}
        transition={{ duration: reduceMotion ? 0 : motionTiming.standard, ease: "easeOut" }}
        className="ui-dialog relative z-10 max-h-[90vh] w-full max-w-[1080px] overflow-y-auto p-5 sm:p-8 lg:p-9"
      >
        <div className="mb-6 flex items-start justify-between gap-5">
          <div className="min-w-0">
            <h2
              id="project-details-title"
              className="text-2xl font-bold leading-tight text-foreground sm:text-3xl"
            >
              {project.title}
            </h2>
            <p className="mt-3 max-w-4xl whitespace-pre-line text-sm leading-relaxed text-secondary sm:text-base">
              {project.description}
            </p>
          </div>
          <Button
            variant="icon"
            size="sm"
            type="button"
            aria-label="Close project details"
            onClick={onClose}
            className="shrink-0"
          >
            <X size={20} aria-hidden="true" />
          </Button>
        </div>

        <ProjectDetails project={project} />
      </motion.section>
    </motion.div>
  );
}