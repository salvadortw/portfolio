import type { Project, Tech } from "../types/types";
import markdownImage from "../assets/images/projects/md-editor.webp";
import minoaImage from "../assets/images/projects/minoa.webp";
import exlibraImage from "../assets/images/projects/exlibra.webp";

export const technologies: Tech[] = [
  { id: 1, name: "React", color: "#61DBFB", icon: "react" },
  { id: 13, name: "Angular", color: "#B52E31", icon: "angular" },
  { id: 2, name: "TypeScript", color: "#0076C6", icon: "typescript" },
  { id: 3, name: "Tailwind CSS", color: "#36B7F0", icon: "tailwindcss" },
  { id: 4, name: "Next.js", color: "#FFFFFF", icon: "nextjs" },
  { id: 5, name: "Node.js", color: "#63B448", icon: "nodejs" },
  { id: 8, name: "JavaScript", color: "#F0DB4F", icon: "javascript" },
  { id: 9, name: "Supabase", color: "#3CC88B", icon: "supabase" },
  { id: 12, name: "CSS", color: "#633194", icon: "css" },
  { id: 14, name: "Git", color: "#E83A2D", icon: "git" },
  { id: 15, name: "GitHub", color: "#FFFFFF", icon: "github" },
  { id: 16, name: "Astro", color: "#E23D6A", icon: "astro" },
  { id: 16, name: "HTML", color: "#DD4B25", icon: "html" },
];

export const projects: Project[] = [
  {
    id: 3,
    name: "Minoa",
    description:
      "Organiza tus ideas sin distracciones: notas, etiquetas, favoritos, archivo y papelera en una interfaz limpia y adaptable a cualquier dispositivo.",
    image: minoaImage,
    stack: [technologies[4], technologies[7], technologies[2], technologies[9]],
    repoUrl: "https://github.com/salvadortw/minoa",
    demoUrl: "https://minoa-xi.vercel.app/",
  },
  {
    id: 1,
    name: "ExLibra",
    description:
      "Plataforma para la gestión de hábitos de lectura y toma de notas. La aplicación permite digitalizar la experiencia de lectura combinando la sincronización en la nube, el análisis de archivos locales y el consumo de APIs externas.",
    image: exlibraImage,
    stack: [technologies[0], technologies[2], technologies[7], technologies[9]],
    repoUrl: "https://github.com/salvadortw/exlibra",
    demoUrl: "https://exlibrab.vercel.app/",
  },
  {
    id: 2,
    name: "Editor Markdown",
    description:
      "Este editor permite gestionar múltiples documentos, aplicar estilos personalizados y exportar contenido en diversos formatos, todo ello ejecutándose localmente en el navegador sin necesidad de una base de datos externa.",
    image: markdownImage,
    stack: [
      technologies[0],
      technologies[8],
      technologies[2],
      technologies[10],
    ],
    repoUrl: "https://github.com/salvadortw/editor-md",
    demoUrl: "https://md-editor-lyart.vercel.app/",
  },
];

export const GITHUB_URL = "https://github.com/salvadortw";
export const LINKEDIN_URL = "https://www.linkedin.com/in/amaro-mendez-arenas/";
