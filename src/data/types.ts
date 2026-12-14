export interface FramedImage {
  src: string;
  alt: string;
  code: string;
  caption: string;
}

export type ProjectStatus = "Active" | "Shipped" | "Research";

export interface ProjectLink {
  label: string;
  href?: string;
  external?: boolean;
  action?: "open-modal";
}

export interface ProjectStory {
  id: string;
  index: string;
  title: string;
  status: ProjectStatus;
  category: string;
  timeframe: string;
  stack: string[];
  image: FramedImage;
  secondaryImage?: FramedImage;
  story: {
    context: string;
    built: string;
    tradeoffs: string;
    outcome: string;
  };
  links: ProjectLink[];
  deepDive: {
    architecture: string[];
    metricsNote: string;
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: string;
  summary: string;
  contributions: string[];
}

export interface FieldDispatch {
  id: string;
  index: string;
  date: string;
  readTime: string;
  topic: string;
  title: string;
  excerpt: string;
  body: string[];
}

export interface SocialChannel {
  platform: string;
  handle: string;
  description: string;
  href: string;
  badge: string;
}
