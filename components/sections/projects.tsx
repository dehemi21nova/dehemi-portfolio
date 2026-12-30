import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProjects } from "@/data/projects";
import { ProjectGrid } from "@/components/projects/project-grid";
import { SectionTitle } from "@/components/ui/section-title";
import { buttonClassName } from "@/components/ui/button";

export default function ProjectsSection() {
  const featuredProjects = getFeaturedProjects();

  return (
    <section
      id="projects"
      aria-labelledby="portfolio-heading"
      className="site-section"
    >
      <div className="site-container w-full">
        <header className="mb-10 text-center md:mb-12">
          <SectionTitle
            id="portfolio-heading"
            title="Portfolio"
            align="center"
            className="text-3xl sm:text-4xl lg:text-5xl"
          />
        </header>

        <ProjectGrid
          projects={featuredProjects}
          emptyMessage="Mark up to three recent projects as featured in data/projects.ts to display them here."
        />

        <div className="mt-8 flex justify-center">
          <Link
            href="/projects"
            className={buttonClassName("primary", "lg")}
          >
            See More Projects
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}