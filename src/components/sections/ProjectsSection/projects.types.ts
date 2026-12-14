export type ProjectCategory =
  | 'personal'
  | 'professional'
  | 'open-source';

export interface ProjectDetailsData {
  overview: string;
  challenge: string;
  solution: string;
  highlights: readonly string[];
}

export interface ProjectData {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  technologies: readonly string[];

  image?: string;
  imageAlt?: string;

  featured?: boolean;

  githubUrl?: string;
  demoUrl?: string;

  details?: ProjectDetailsData;
}