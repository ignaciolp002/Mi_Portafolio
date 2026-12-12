export type StackCategoryId = "frontend" | "backend" | "qa";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  metricBadge: string;
  metricTone: "award" | "qa" | "primary";
  summary: string;
  highlights: string[];
  stack: string[];
  imageSrc: string;
  imageAlt: string;
  deviceLabel: string;
  repoUrl?: string;
}

export interface TechItem {
  name: string;
  level: string;
}

export interface TechCategory {
  id: StackCategoryId;
  title: string;
  subtitle: string;
  accent: "primary" | "secondary" | "qa";
  items: TechItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  badge: string;
  highlights: string[];
  tags: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  details: string;
}

export interface ProfileData {
  name: string;
  shortName: string;
  headline: string;
  subheadline: string;
  bio: string;
  location: string;
  email: string;
  phone: string;
  availability: string;
  links: {
    github: string;
    linkedin: string;
  };
  softSkills: string[];
  languages: { name: string; level: string }[];
}
