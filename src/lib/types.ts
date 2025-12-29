import type { LucideIcon } from 'lucide-react';

export interface Project {
  id: number;
  title: string;
  description: string;
  image: {
    src: string;
    width: number;
    height: number;
    hint: string;
  };
  technologies: string[];
  link?: string;
}

export interface SkillCategory {
  category: string;
  skills: {
    name: string;
    level: number;
    icon?: LucideIcon;
  }[];
}
