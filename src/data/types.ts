export interface MediaItem {
  type: "image" | "video";
  label: string;
  url: string;
}

export interface LinkItem {
  label: string;
  url: string;
  icon: string;
}

export interface Project {
  title: string;
  year: string;
  description: string[];
  media: MediaItem[];
  tags: string[];
  links: LinkItem[];
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: { label: string; icon: string }[];
}

export interface TimelineEntry {
  role: string;
  organization: string;
  period: string;
  location: string;
  description: string[]; // Array of bullet points
}

export interface Achievement {
  title: string;
  organization: string;
  date: string;
  kind: "award" | "certification";
  description: string;
  link?: LinkItem;
}
