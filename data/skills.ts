import type { IconType } from "react-icons";
import {
  SiCss,
  SiDocker,
  SiFigma,
  SiGit,
  SiGithub,
  SiGithubcopilot,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostman,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";

export interface Technology {
  name: string;
  Icon: IconType;
  color: string;
}

export const skillCategories = [
  {
    id: "programming-languages",
    name: "Programming Languages",
    technologies: [
      { name: "HTML5", Icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", Icon: SiCss, color: "#1572B6" },
      { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
      { name: "Python", Icon: SiPython, color: "#3776AB" },
    ],
  },
  {
    id: "frontend-development",
    name: "Frontend Development",
    technologies: [
      { name: "React", Icon: SiReact, color: "#61DAFB" },
    ],
  },
  {
    id: "backend-development",
    name: "Backend Development",
    technologies: [
      { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
    ],
  },
  {
    id: "databases",
    name: "Databases",
    technologies: [
      { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
    ],
  },
  {
    id: "frameworks-libraries",
    name: "Frameworks & Libraries",
    technologies: [
      { name: "Next.js", Icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Vite", Icon: SiVite, color: "#646CFF" },
    ],
  },
  {
    id: "tools-technologies",
    name: "Tools & Technologies",
    technologies: [
      { name: "Postman", Icon: SiPostman, color: "#FF6C37" },
      { name: "Docker", Icon: SiDocker, color: "#2496ED" },
      { name: "Git", Icon: SiGit, color: "#F05032" },
      { name: "GitHub", Icon: SiGithub, color: "#FFFFFF" },
      { name: "Linux", Icon: SiLinux, color: "#FCC624" },
      { name: "Figma", Icon: SiFigma, color: "#F24E1E" },
      { name: "GitHub Copilot", Icon: SiGithubcopilot, color: "#FFFFFF" },
    ],
  },
] satisfies {
  id: string;
  name: string;
  technologies: Technology[];
}[];

export type SkillCategory = (typeof skillCategories)[number]["id"];

export const allTechnologies = skillCategories.flatMap(
  (category) => category.technologies,
);
