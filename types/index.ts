export interface Profile {
  name: string;
  title: string;
  tagline: string;
  bio: string;
  email: string;
  location: string;
  available: boolean;
  avatarUrl?: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Skill {
  name: string;
  icon?: string;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  clientLocation: string;
  stack: string[];
  duration: string;
  url?: string;
  featured?: boolean;
}

export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
  geography?: string;
}

export interface SocialLink {
  label: string;
  url: string;
  icon: "github" | "linkedin" | "twitter" | "website";
}
