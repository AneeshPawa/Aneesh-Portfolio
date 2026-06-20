export interface SocialLink {
  label: string;
  href: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  type: string; // e.g. "Full-time", "Internship"
  description: string;
}

export interface SkillCategory {
  name: string;
  icon: string; // Material Symbols ligature name
  accent: "primary" | "secondary" | "tertiary" | "outline";
  skills: string[];
}

export interface Project {
  title: string;
  company?: string;
  description: string;
  tags: string[];
  image?: string; // path under /public, omit to show placeholder
  liveUrl?: string;
  codeUrl?: string;
}

export interface Profile {
  name: string;
  role: string;
  tagline: string;
  openToWork: boolean;
  avatar?: string; // path under /public, omit to show placeholder
  email: string;
  socials: SocialLink[];
  experience: ExperienceItem[];
  skills: SkillCategory[];
  projects: Project[];
}
