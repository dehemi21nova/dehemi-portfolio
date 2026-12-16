"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useState } from "react";
import {
  getProjectCategories,
  projects,
  sortProjectsNewestFirst,
} from "@/data/projects";
import { ProjectFilters } from "@/components/projects/project-filters";
import { ProjectGrid } from "@/components/projects/project-grid";

export function ProjectListingPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const categories = getProjectCategories();
  const sortedProjects = sortProjectsNewestFirst(projects);
  const filteredProjects = sortedProjects.filter(
    (project) =>
      selectedCategory === "all" || project.category === selectedCategory,
  );

  return (
    <div className="site-page">
      <main className="site-container site-container--listing relative z-10 pb-20 pt-7 md:pt-9">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
          <Link
            href="/#home"
            className="site-breadcrumb-link"
          >
            Home
          </Link>
          <ChevronRight
            size={15}
            aria-hidden="true"
            className="text-muted"
          />
          <span aria-current="page" className="site-breadcrumb-current">
            Projects
          </span>
        </nav>

        <header className="mx-auto mb-8 mt-7 max-w-4xl text-center md:mb-9">
          <h1 className="site-section-title text-3xl sm:text-4xl lg:text-5xl">
            All{" "}
            <span className="gradient-text">
              Projects
            </span>
          </h1>
          <p className="mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-secondary sm:text-base">
            A complete collection of my work, organized by category.
          </p>
        </header>

        <ProjectFilters
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        <div className="mt-7">
          <ProjectGrid
            projects={filteredProjects}
            emptyMessage={
              projects.length === 0
                ? "No project details have been added yet. Add verified projects in data/projects.ts."
                : "No projects match this category."
            }
          />
        </div>
      </main>
    </div>
  );
}