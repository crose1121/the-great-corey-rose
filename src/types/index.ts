export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface ContactInfo {
  email: string;
  linkedin: string;
  linkedinUrl: string;
  github: string;
  githubUrl: string;
  location: string;
}

export interface SkillCategory {
  label: string;
  skills: string[];
}

export interface Experience {
  title: string;
  company: string;
  period: string;
  location: string;
  description: string;
  bullets: string[];
}

export interface Project {
  name: string;
  tagline: string;
  tech: string;
  url?: string;
  bullets: string[];
}

export interface Education {
  institution: string;
  program: string;
  detail?: string;
}

export interface ResumeData {
  name: string;
  tagline: string;
  summary: string;
  contact: ContactInfo;
  skills: SkillCategory[];
  experience: Experience[];
  projects: Project[];
  education: Education[];
  competencies: string[];
  remoteWork: string;
}
