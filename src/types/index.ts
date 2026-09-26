export interface ProjectScreenshot {
  src: string;
  alt: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: "Mobile Game" | "Full-Stack Web & Mobile" | "Mobile & Backend";
  status: "Shipped" | "Completed MVP" | "Active";
  stack: {
    frontend: string[];
    backend?: string[];
    database?: string[];
    authOrTools?: string[];
  };
  overview: string;
  implementedFeatures: string[];
  technicalHighlights: string[];
  screenshots?: ProjectScreenshot[];
  packageOrRepo?: {
    packageName?: string;
    frontendGithubUrl?: string;
    backendGithubUrl?: string;
    liveUrl?: string;
  };
}


export interface Capability {
  domain: string;
  summary: string;
  technologies: string[];
  concreteExamples: string[];
}

export interface WorkLogItem {
  status: "In Progress" | "Exploring" | "Iterating";
  title: string;
  description: string;
  focusArea: string;
  technologies: string[];
}

export interface SocialLink {
  label: string;
  url: string;
  handle: string;
}

export interface ProfileInfo {
  name: string;
  role: string;
  headline: string;
  summary: string;
  location: string;
  timezone: string;
  status: string;
  email: string;
  socials: SocialLink[];
}
