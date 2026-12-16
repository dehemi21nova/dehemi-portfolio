import { CalendarDays, ExternalLink, FileText } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type { Project } from "@/data/projects";
import { ProjectImageViewer } from "@/components/projects/project-image-viewer";
import { buttonClassName } from "@/components/ui/button";

interface ProjectDetailsProps {
  project: Project;
}

export function ProjectDetails({ project }: ProjectDetailsProps) {
  const metadata = [
    { label: "Client", value: project.client },
    { label: "Role", value: project.role },
    { label: "Status", value: project.status },
    { label: "Category", value: project.category },
  ].filter((item) => item.value?.trim());

  const actions = [
    {
      label: "Visit live website",
      href: project.liveUrl,
      Icon: ExternalLink,
    },
    {
      label: "Open GitHub repository",
      href: project.githubUrl,
      Icon: FaGithub,
    },
    {
      label: "Open project documentation",
      href: project.documentUrl,
      Icon: FileText,
    },
  ].filter((action) => action.href?.trim());

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.9fr)] md:gap-8">
        <div className="ui-card rounded-2xl p-2">
          <ProjectImageViewer
            src={project.image}
            alt={`${project.title} project screenshot`}
            className="rounded-xl"
          />
        </div>

        <div className="flex min-w-0 flex-col justify-between gap-6 py-1">
          {metadata.length > 0 && (
            <dl className="grid grid-cols-2 gap-x-4 gap-y-5 sm:gap-x-6">
              {metadata.map((item) => (
                <div key={item.label} className="min-w-0">
                  <dt                   className="text-sm text-muted">{item.label}:</dt>
                  <dd
                    className={`mt-1 break-words text-sm font-semibold sm:text-base ${
                      item.label === "Status"
                        ? "text-[var(--site-accent-purple)]"
                        : "text-foreground"
                    }`}
                  >
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          <div className="flex flex-wrap items-end justify-between gap-4">
            {project.duration && (
              <div>
                <p className="text-sm text-muted">Duration:</p>
                <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-foreground sm:text-base">
                  <CalendarDays size={17} aria-hidden="true" />
                  {project.duration}
                </p>
              </div>
            )}

            {actions.length > 0 && (
              <nav
                aria-label="Project links"
                className="flex flex-wrap gap-2.5"
              >
                {actions.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className={buttonClassName("icon", "md", "size-11")}
                  >
                    <Icon size={19} aria-hidden="true" />
                  </a>
                ))}
              </nav>
            )}
          </div>
        </div>
      </div>

      {project.technologies.length > 0 && (
        <section>
          <h3 className="text-base font-semibold text-foreground">
            Technologies
          </h3>
          <ul className="mt-2.5 flex flex-wrap gap-2.5">
            {project.technologies.map((technology) => (
              <li
                key={technology}
                className="rounded-full border border-[var(--site-border)] bg-white/[0.04] px-4 py-2 text-sm font-medium text-secondary"
              >
                {technology}
              </li>
            ))}
          </ul>
        </section>
      )}

      {project.features.length > 0 && (
        <section>
          <h3 className="text-base font-semibold text-foreground">
            Key Features
          </h3>
          <ul className="mt-2.5 space-y-1.5">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex gap-3 text-sm leading-relaxed text-secondary sm:text-base"
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-[var(--site-accent-purple)]"
                />
                {feature}
              </li>
            ))}
          </ul>
        </section>
      )}

    </div>
  );
}