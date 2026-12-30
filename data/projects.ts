export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  duration?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

// Copy a whole { ... }, block to add a project. Give each project a unique id.
// Move blocks up or down to change the display order. Delete a block to remove it.
// The homepage shows the first 3 with featured: true. Omit liveUrl if undeployed.
export const projects: Project[] = [






  {
    id: "bubly",
    title: "11111BUBLY",
    githubUrl: "https://github.com/dehemi21nova/child-bubbly-secound-year-project",
    liveUrl: "https://child-bubbly.onrender.com",
    category: "AI",
    description: "A nursery management system and learning management system (LMS).1111111111111111111111111111600 × 900 px",
    image: "/images/projects/bubly-mockup.png",
    featured: true,
  },

  {
    id: "bubly",
    title: "BUBLY",
    githubUrl: "https://github.com/dehemi21nova/child-bubbly-secound-year-project",
    liveUrl: "https://child-bubbly.onrender.com",
    category: "Learning Management System",
    description: "A nursery management system and learning management system (LMS).111111111111111111111111111",
    image: "/images/projects/bubly-mockup.png",
    featured: true,
  },

  {
    id: "bubly",
    title: "B90UBLY",
    githubUrl: "https://github.com/dehemi21nova/child-bubbly-secound-year-project",
    liveUrl: "https://child-bubbly.onrender.com",
    category: "Learning Management System",
    description: "A nursery management system and learning management system (LMS).111111111111111111111111111",
    image: "/images/projects/bubly-mockup.png",
    featured: true,
  },

  {
    id: "bubly",
    title: "BUB78LY",
    githubUrl: "https://github.com/dehemi21nova/child-bubbly-secound-year-project",
    liveUrl: "https://child-bubbly.onrender.com",
    category: "Learning Management System",
    description: "A nursery management system and learning management system (LMS).111111111111111111111111111",
    image: "/images/projects/bubly-mockup.png",
    featured: true,
  },









];

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured).slice(0, 3);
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
