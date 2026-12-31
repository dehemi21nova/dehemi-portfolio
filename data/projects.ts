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
    id: "interactive-3d-badge",
    title: "Interactive 3D Badge",
    githubUrl: "https://github.com/dehemi21nova/interactive-3D-badge-dehemi",
    liveUrl: "https://dehemi-badge.onrender.com/",
    category: "Web Application",
    description: "An interactive 3D digital identity badge featuring realistic lanyard physics, smooth card flipping, social links, and LinkedIn QR code integration. Built with React, TypeScript, Three.js, and Rapier.",
    image: "/images/projects/Interactive 3D badge portfolio cover.png",
    featured: true,
  },

  {
    id: "novaforge",
    title: "novaForge",
    githubUrl: "https://github.com/dehemi21nova/novaForge-BCS-competition",
    liveUrl: "https://novaforge-40t5.onrender.com/",
    category: "Web Application",
    description: "A futuristic smart mobility prototype developed for the BCS UI/UX Competition, featuring an immersive interface, interactive route visualization, and a simulated journey experience.",
    image: "/images/projects/novaForge smart mobility case study.png",
    featured: true,
  },

  {
    id: "bubbly",
    title: "BUBBLY Nursery Management System",
    githubUrl: "https://github.com/dehemi21nova/child-bubbly-secound-year-project",
    liveUrl: "https://child-bubbly.onrender.com/",
    category: "Web Application",
    description: "A full-stack nursery and learning management system developed as a second-year group project, featuring role-based dashboards, attendance management, assignments, and real-time communication.",
    image: "/images/projects/bubly cover.png",
    featured: true,
  },

  {
    id: "bubly-78",
    title: "BUB78LY",
    githubUrl: "https://github.com/dehemi21nova/child-bubbly-secound-year-project",
    liveUrl: "https://child-bubbly.onrender.com/",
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
