import type { Project, SkillCategory, Certification } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Code, Database, BarChart, Cpu, Share2, Layers } from 'lucide-react';

const findImage = (id: string) => {
    const image = PlaceHolderImages.find(img => img.id === id);
    if (!image) {
        // Fallback for when image is not found
        return { src: 'https://placehold.co/600x400', width: 600, height: 400, hint: 'placeholder' };
    }
    const url = new URL(image.imageUrl);
    const pathParts = url.pathname.split('/');
    const width = parseInt(pathParts[pathParts.length - 2], 10);
    const height = parseInt(pathParts[pathParts.length - 1], 10);
    return { src: image.imageUrl, width, height, hint: image.imageHint };
}

export const profile = {
  name: 'Ritik Kumar',
  title: 'Software Engineer & Data Analyst',
  summary: 'A passionate B.Tech student graduating in 2027, specializing in building robust software solutions and extracting insights from complex datasets. Eager to apply my skills in a dynamic professional environment.',
  avatar: findImage('profile-picture'),
  socials: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
  },
  resumeUrl: '/Ritik_Kumar_Resume.pdf',
};

export const projects: Project[] = [
  {
    id: 1,
    title: 'Insightify',
    description: 'An interactive data visualization dashboard that provides real-time analytics on sales data, helping businesses make informed decisions.',
    image: findImage('project-1'),
    technologies: ['React', 'D3.js', 'Node.js', 'PostgreSQL'],
    link: '#',
  },
  {
    id: 2,
    title: 'CodeConnect',
    description: 'A social platform for developers to collaborate on projects, share code snippets, and participate in coding challenges.',
    image: findImage('project-2'),
    technologies: ['Next.js', 'TypeScript', 'Firebase', 'Tailwind CSS'],
    link: '#',
  },
  {
    id: 3,
    title: 'AutoML Pipeline',
    description: 'A machine learning project that automates the process of model selection and hyperparameter tuning for classification tasks.',
    image: findImage('project-3'),
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'Flask'],
    link: '#',
  },
];

export const skills: SkillCategory[] = [
  {
    category: 'Programming Languages',
    skills: [
      { name: 'Python', level: 90, icon: Code },
      { name: 'JavaScript / TypeScript', level: 85, icon: Code },
      { name: 'Java', level: 75, icon: Code },
      { name: 'SQL', level: 80, icon: Database },
    ],
  },
  {
    category: 'Data Analysis & ML',
    skills: [
      { name: 'Pandas & NumPy', level: 90, icon: BarChart },
      { name: 'Scikit-learn', level: 80, icon: Cpu },
      { name: 'TensorFlow / Keras', level: 70, icon: Cpu },
      { name: 'Matplotlib & Seaborn', level: 85, icon: BarChart },
    ],
  },
  {
    category: 'Frameworks & Libraries',
    skills: [
      { name: 'React / Next.js', level: 85, icon: Layers },
      { name: 'Node.js / Express', level: 80, icon: Share2 },
      { name: 'Flask / Django', level: 75, icon: Share2 },
      { name: 'Tailwind CSS', level: 90, icon: Layers },
    ],
  },
];

export const certifications: Certification[] = [
  {
    id: 1,
    title: 'Google Advanced Data Analytics',
    issuer: 'Google',
    issueDate: 'Jan 2024',
    logo: findImage('google-logo'),
    credentialUrl: '#',
  },
  {
    id: 2,
    title: 'IBM AI Engineering Professional',
    issuer: 'IBM',
    issueDate: 'Dec 2023',
    logo: findImage('ibm-logo'),
    credentialUrl: '#',
  },
];
