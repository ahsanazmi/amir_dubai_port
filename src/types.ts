export type CategoryId = "all" | "films" | "clarminds" | "commercial";

export interface Category {
  id: CategoryId;
  label: string;
}

export interface Project {
  cat: Exclude<CategoryId, "all">;
  kind: string;
  title: string;
  year: string;
  role: string;
  org: string;
  description: string;
  work: string[];
  /** Optional still/thumbnail URL. YouTube thumbnail is used automatically when empty. */
  image: string;
  /** YouTube URL (youtu.be/… or youtube.com/watch?v=…) */
  video: string;
  feature?: boolean;
}

export interface Experience {
  org: string;
  title: string;
  when: string;
  now?: boolean;
  points: string[];
}

export type IconName = "film" | "pen" | "signal" | "cube" | "stack" | "spark";

export interface SkillGroup {
  name: string;
  icon: IconName;
  items: string[];
}

export interface Social {
  label: string;
  url: string;
}

export interface Photo {
  src: string;
  caption: string;
}

export interface Site {
  name: string;
  nameArabic: string;
  roles: string[];
  tagline: string;
  intro: string;
  availability: string;
  email: string;
  phone: string;
  whatsapp: string;
  portrait: string;
}
