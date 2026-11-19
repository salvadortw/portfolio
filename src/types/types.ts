import type { ImageMetadata } from "astro";

export interface Tech {
  id: number;
  name: string;
  color: string;
  icon: string;
}

export interface Project {
  id: number;
  name: string;
  description: string;
  image: ImageMetadata;
  stack: Tech[];
  repoUrl: string;
  demoUrl: string;
}
