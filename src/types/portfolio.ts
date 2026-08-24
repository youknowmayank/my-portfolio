export type ProjectStatus = 'COMPLETED' | 'BUILDING' | 'EXPERIMENT' | 'IN PROGRESS' | 'CONCEPT';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription?: string;
  category: 'AI/ML' | 'Full-Stack' | 'Tools & Utilities';
  tags: string[];
  link: string;
  github?: string;
  featured?: boolean;
  color: string;
  image?: string;
  stats?: { label: string; value: string }[];
  // 10-Point Project Detail System
  overview?: string;
  problem?: string;
  solution?: string;
  features?: string[];
  howItWorks?: string[]; // Pipeline architecture flow
  challenges?: string[];
  learnings?: string[];
  status?: ProjectStatus;
  hasLiveDemo?: boolean;
}

export interface SkillDomain {
  id: string;
  title: string;
  icon: string;
  description: string;
  tags: string[];
}

export interface SkillCategory {
  title: string;
  skills: {
    name: string;
    level: string;
    icon?: string;
    description?: string;
  }[];
}

export interface Milestone {
  year: string;
  title: string;
  role: string;
  organization: string;
  description: string;
  highlights: string[];
  type: 'education' | 'experience' | 'achievement';
  badge: string;
}

export interface PhilosophyPillar {
  number: string;
  title: string;
  description: string;
  tech: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  label: string;
  handle: string;
  icon: string;
  description: string;
}

export type AIExperimentStatus = 'EXPERIMENT' | 'BUILDING' | 'PLANNED';

export interface AIExperiment {
  id: string;
  number: string;
  title: string;
  description: string;
  status: AIExperimentStatus;
  tags: string[];
  icon: string;
  githubUrl?: string;
  demoUrl?: string;
}

export type CurrentlyBuildingStatus = 'BUILDING' | 'EXPLORING' | 'LEARNING' | 'PLANNED';

export interface CurrentlyBuildingItem {
  id: string;
  number: string;
  title: string;
  description: string;
  status: CurrentlyBuildingStatus;
  technologies: string[];
  focus: string;
}

export type RoadmapStatus = 'CURRENTLY LEARNING' | 'EXPLORING' | 'FUTURE';

export interface RoadmapTier {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  status: RoadmapStatus;
  skills: string[];
  highlight: string;
}

export interface CodingProfile {
  id: string;
  platform: string;
  subtitle?: string;
  handle: string;
  url?: string;
  status: 'ACTIVE' | 'PROFILE COMING SOON';
  description: string;
  icon: string;
  color: string;
  metricsPlaceholder?: string;
}

export interface TechConnectionGroup {
  id: string;
  title: string;
  flow: string[];
  description: string;
}

export interface ArchitectureDiagram {
  id: string;
  title: string;
  subtitle: string;
  project: string;
  flow: { step: string; detail: string; icon?: string }[];
  description: string;
}

export type NoteStatus = 'PUBLISHED' | 'COMING SOON' | 'DRAFT';

export interface StudentNote {
  id: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  status: NoteStatus;
  date: string;
  content?: { heading: string; body: string; code?: string }[];
  takeaways?: string[];
}

export interface OpportunityItem {
  title: string;
  description: string;
  icon: string;
  badge: string;
}
