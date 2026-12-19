export interface ProjectCaseStudy {
  context: string;
  objective: string;
  role: string;
  contributions: {
    title: string;
    detail: string;
  }[];
  flow?: {
    label: string;
    detail: string;
  }[];
  technicalChoices?: {
    label: string;
    value: string;
    detail?: string;
  }[];
  evidence?: Array<{
    image: string;
    alt: string;
    caption: string;
    wide?: boolean;
  }>;
  result: string;
  learnings: string[];
  note?: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  fullDescription: string;
  image: string;
  imageCaption?: string;
  imageFit?: 'contain' | 'cover';
  imageBackground?: 'light' | 'dark';
  technologies: string[];
  features: string[];
  architecture?: string[];
  codeSnippet?: {
    language: string;
    filename: string;
    code: string;
  };
  githubUrl?: string;
  demoUrl?: string;
  demoVideo?: { src: string; caption: string };
  status: 'Terminé' | 'En cours' | 'Prototypage';
  date: string;
  caseStudy?: ProjectCaseStudy;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  skills: string[];
  description: string;
}

export interface JourneyMilestone {
  year: string;
  title: string;
  institution: string;
  description: string;
  keyLearnings: string[];
  isFuture?: boolean;
  status?: string;
}

export interface ContactInfo {
  email: string;
  linkedin: string;
  github: string;
}
