import type { IconType } from "react-icons";
import { FiActivity, FiLayers, FiMapPin, FiSend, FiServer, FiWind } from "react-icons/fi";
import {
  SiCss,
  SiEslint,
  SiExpress,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiLeaflet,
  SiMongodb,
  SiMongoose,
  SiNextdotjs,
  SiNodedotjs,
  SiNpm,
  SiOpenstreetmap,
  SiReact,
  SiRender,
  SiSocketdotio,
  SiTailwindcss,
  SiThreedotjs,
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
    id: "languages-styling",
    name: "Languages & Styling",
    technologies: [
      { name: "HTML", Icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", Icon: SiCss, color: "#3399FF" },
      { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", Icon: SiTypescript, color: "#519BFA" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
    ],
  },
  {
    id: "frontend-animation",
    name: "Frontend & Animation",
    technologies: [
      { name: "React", Icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", Icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "Motion", Icon: FiWind, color: "#FFE53B" },
    ],
  },
  {
    id: "backend-apis",
    name: "Backend & APIs",
    technologies: [
      { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", Icon: SiExpress, color: "#FFFFFF" },
      { name: "REST APIs", Icon: FiServer, color: "#60A5FA" },
      { name: "Socket.IO", Icon: SiSocketdotio, color: "#FFFFFF" },
      { name: "Nodemailer", Icon: FiSend, color: "#5EBAFF" },
    ],
  },
  {
    id: "database-authentication",
    name: "Database & Authentication",
    technologies: [
      { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
      { name: "Mongoose", Icon: SiMongoose, color: "#F87171" },
      { name: "JWT", Icon: SiJsonwebtokens, color: "#FB71CB" },
    ],
  },
  {
    id: "3d-physics",
    name: "3D & Physics",
    technologies: [
      { name: "Three.js", Icon: SiThreedotjs, color: "#FFFFFF" },
      { name: "React Three Fiber", Icon: SiReact, color: "#61DAFB" },
      { name: "Drei", Icon: FiLayers, color: "#A78BFA" },
      { name: "Rapier", Icon: FiActivity, color: "#C084FC" },
    ],
  },
  {
    id: "mapping",
    name: "Mapping",
    technologies: [
      { name: "Leaflet", Icon: SiLeaflet, color: "#99C74A" },
      { name: "React Leaflet", Icon: FiMapPin, color: "#34D399" },
      { name: "OpenStreetMap", Icon: SiOpenstreetmap, color: "#A5CC72" },
    ],
  },
  {
    id: "development-deployment",
    name: "Development & Deployment",
    technologies: [
      { name: "Git", Icon: SiGit, color: "#F05032" },
      { name: "GitHub", Icon: SiGithub, color: "#FFFFFF" },
      { name: "npm", Icon: SiNpm, color: "#FF5757" },
      { name: "Vite", Icon: SiVite, color: "#957CFF" },
      { name: "ESLint", Icon: SiEslint, color: "#998AFF" },
      { name: "GitHub Actions", Icon: SiGithubactions, color: "#58A6FF" },
      { name: "Render", Icon: SiRender, color: "#FFFFFF" },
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
