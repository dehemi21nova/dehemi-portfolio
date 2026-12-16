export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  image: string;
  client?: string;
  role?: string;
  status?: string;
  duration?: string;
  dateForSorting: string;
  technologies: string[];
  features: string[];
  liveUrl?: string;
  githubUrl?: string;
  documentUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "bubly",
    slug: "bubly",
    title: "BUBLY",
    category: "Learning Management System",
    description: "A nursery management system and learning management system (LMS).",
    image: "/images/projects/bubly-mockup.png",
    dateForSorting: "",
    technologies: [],
    features: [],
    featured: true,
  },
];

export function sortProjectsNewestFirst(items: readonly Project[]) {
  return [...items].sort((left, right) => {
    const leftDate = Date.parse(left.dateForSorting);
    const rightDate = Date.parse(right.dateForSorting);
    const safeLeftDate = Number.isNaN(leftDate) ? 0 : leftDate;
    const safeRightDate = Number.isNaN(rightDate) ? 0 : rightDate;

    return safeRightDate - safeLeftDate;
  });
}

export function getFeaturedProjects() {
  return sortProjectsNewestFirst(
    projects.filter((project) => project.featured),
  ).slice(0, 3);
}

export function getProjectCategories() {
  return Array.from(
    new Set(
      projects
        .map((project) => project.category.trim())
        .filter(Boolean),
    ),
  ).sort((left, right) => left.localeCompare(right));
}
