export type PortfolioProject = {
  id: string;
  title: string;
  slug: string;
  description: string;
  imageUrl?: string | null;
  demoUrl?: string | null;
  repoUrl?: string | null;
  techStack?: string | null;
  isFeatured: boolean;
  sortOrder: number;
};

export type PortfolioSkill = {
  id: string;
  name: string;
  category: string;
  icon?: string | null;
  level?: number | null;
  sortOrder: number;
};

export type PortfolioResponse = {
  featuredProjects: PortfolioProject[];
  projects: PortfolioProject[];
  skills: PortfolioSkill[];
  siteSettings: Record<string, string>;
};
