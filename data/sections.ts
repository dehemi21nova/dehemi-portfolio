
export interface SectionConfig {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  showInNavigation: boolean;
}

export const sections = [
  {
    id: "home",
    number: "01",
    title: "Home / Hero Section",
    shortTitle: "Home",
    description: "Personal introduction and digital identity.",
    showInNavigation: true,
  },
  {
    id: "about",
    number: "02",
    title: "About Me",
    shortTitle: "About",
    description: "My story, vision and professional journey.",
    showInNavigation: true,
  },
  {
    id: "education",
    number: "03",
    title: "Education",
    shortTitle: "Education",
    description: "Academic background and qualifications.",
    showInNavigation: true,
  },
  {
    id: "volunteering",
    number: "04",
    title: "Volunteering & Community Work",
    shortTitle: "Volunteering",
    description: "Volunteering, community initiatives and impact.",
    showInNavigation: false,
  },
  {
    id: "skills",
    number: "05",
    title: "Technical Skills",
    shortTitle: "Skills",
    description: "Technologies, tools and technical expertise.",
    showInNavigation: true,
  },
  {
    id: "projects",
    number: "06",
    title: "Featured Projects",
    shortTitle: "Projects",
    description: "Selected projects and innovative solutions.",
    showInNavigation: true,
  },
  {
    id: "certifications",
    number: "07",
    title: "Certifications",
    shortTitle: "Certifications",
    description: "Professional credentials and continuous learning.",
    showInNavigation: false,
  },
  {
    id: "research",
    number: "08",
    title: "Publications & Research",
    shortTitle: "Research",
    description: "Research interests and academic contributions.",
    showInNavigation: false,
  },
  {
    id: "blog",
    number: "09",
    title: "Blogs & Articles",
    shortTitle: "Blog",
    description: "Technical insights and learning experiences.",
    showInNavigation: false,
  },
  {
    id: "contact",
    number: "10",
    title: "Get in Touch",
    shortTitle: "Contact",
    description: "Let's connect and build something meaningful.",
    showInNavigation: true,
  },
  {
    id: "footer",
    number: "11",
    title: "Footer",
    shortTitle: "Footer",
    description: "Quick links and social connections.",
    showInNavigation: false,
  },
] as const satisfies readonly SectionConfig[];

export type SectionId = (typeof sections)[number]["id"];

export const mainNavigation = sections
  .filter((section) => section.showInNavigation)
  .map((section) => ({
    label: section.shortTitle,
    href: `#${section.id}`,
  }));

export const secondaryNavigation = sections
  .filter(
    (section) =>
      !section.showInNavigation &&
      section.id !== "footer"
  )
  .map((section) => ({
    label: section.shortTitle,
    href: `#${section.id}`,
  }));
