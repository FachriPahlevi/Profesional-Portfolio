export interface Experience {
  id: number;
  role: string;
  company: string;
  logo?: string;
  period: string;
  location: string;
  type: string;
  overview: string;
  keyContributions: string[];
  technologies: string[];
  impact: string;
}

export const experiences: Experience[] = [
  {
    id: 1,
    role: "Fullstack Developer",
    company: "PT Agatos Multi Solusi",
    logo: "/images/logo/agatos_logo.png",
    period: "Jan 2026 — Present",
    location: "On-site",
    type: "full-time",
    overview: "",
    keyContributions: [],
    technologies: [],
    impact: "",
  },
  {
    id: 2,
    role: "Fullstack Developer",
    company: "PT Guide Santai Service",
    logo: "/images/logo/guide_santai_logo.jpeg",
    period: "Aug 2025 — Present",
    location: "Remote",
    type: "contract",
    overview: "",
    keyContributions: [],
    technologies: [],
    impact: "",
  },
  {
    id: 3,
    role: "Fullstack Developer",
    company: "Blimbing Digital",
    logo: "/images/logo/blimbing_logo.jpeg",
    period: "Feb 2024 – Oct 2025",
    location: "Surabaya, Indonesia",
    type: "full-time",
    overview: "",
    keyContributions: [],
    technologies: [],
    impact: "",
  },
  {
    id: 4,
    role: "IT ERP Project Support",
    company: "ERP Migration Project",
    logo: "",
    period: "2024",
    location: "Indonesia",
    type: "contract",
    overview: "",
    keyContributions: [],
    technologies: [],
    impact: "",
  },
];

export const getExperiences = (t: any): Experience[] => {
  if (!t?.experienceItems?.items) return experiences;
  
  return experiences.map((exp, index) => {
    const localizedExp = t.experienceItems.items[index];
    if (!localizedExp) return exp;
    
    return {
      ...exp,
      role: localizedExp.role || exp.role,
      company: localizedExp.company || exp.company,
      period: localizedExp.period || exp.period,
      location: localizedExp.location || exp.location,
      type: localizedExp.type || exp.type,
      overview: localizedExp.overview || exp.overview,
      keyContributions: localizedExp.contributions || exp.keyContributions,
      impact: localizedExp.impact || exp.impact,
      technologies: localizedExp.tags || exp.technologies,
    };
  });
};
