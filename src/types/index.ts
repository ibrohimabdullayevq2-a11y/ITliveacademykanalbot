export type ProjectCategory = 'all' | 'fullstack' | 'backend' | 'bot' | 'algorithm';

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: 'fullstack' | 'backend' | 'bot' | 'algorithm';
  problem: string;
  solution: string;
  architectureDetails: string[];
  techStack: string[];
  metrics: string[];
  thumbnail: string;
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  year: number;
}

export type SkillLevel = 'Expert' | 'Advanced' | 'Exploring';

export interface SkillItem {
  name: string;
  level: SkillLevel;
  iconName: string;
  description?: string;
}

export interface SkillCategory {
  category: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  type: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

export interface PersonalInfo {
  name: string;
  handle: string;
  titles: string[];
  bio: string;
  location: string;
  timezone: string;
  availableForHire: boolean;
  yearsOfExperience: number;
  completedProjects: number;
  githubCommits: number;
  socials: {
    github: string;
    telegram: string;
    linkedin: string;
    twitter: string;
    email: string;
  };
}
