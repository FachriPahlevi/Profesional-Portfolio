export interface Skill {
  name: string;
  icon?: string;
  tier?: 'proficient' | 'familiar';
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    icon: "SiReact",
    skills: [
      { name: "React.js", icon: "SiReact", tier: "proficient" },
      { name: "Next.js", icon: "SiNextdotjs", tier: "proficient" },
      { name: "TypeScript", icon: "SiTypescript", tier: "proficient" },
      { name: "Tailwind CSS", icon: "SiTailwindcss", tier: "proficient" },
      { name: "Inertia.js", icon: "SiInertia", tier: "proficient" },
      { name: "Vue.js", icon: "SiVuedotjs", tier: "familiar" },
      { name: "Flutter", icon: "SiFlutter", tier: "familiar" },
    ],
  },
  {
    id: "backend",
    title: "Backend & API",
    icon: "SiNodedotjs",
    skills: [
      { name: "Laravel", icon: "SiLaravel", tier: "proficient" },
      { name: "NestJS", icon: "SiNestjs", tier: "proficient" },
      { name: "REST API", icon: "SiOpenapiinitiative", tier: "proficient" },
      { name: "Authentication", icon: "SiAuth0", tier: "proficient" },
      { name: ".NET / C#", icon: "SiDotnet", tier: "familiar" },
    ],
  },
  {
    id: "database",
    title: "Database & SQL",
    icon: "SiPostgresql",
    skills: [
      { name: "PostgreSQL", icon: "SiPostgresql", tier: "proficient" },
      { name: "MySQL", icon: "SiMysql", tier: "proficient" },
      { name: "SQL Query", icon: "SiDatabricks", tier: "proficient" },
      { name: "Stored Procedures", icon: "SiDatagrip", tier: "proficient" },
      { name: "Triggers", icon: "SiApache", tier: "proficient" },
      { name: "Data Validation", icon: "SiAwslambda", tier: "proficient" },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    icon: "SiDocker",
    skills: [
      { name: "Git", icon: "SiGit", tier: "proficient" },
      { name: "Docker", icon: "SiDocker", tier: "proficient" },
      { name: "Postman", icon: "SiPostman", tier: "proficient" },
      { name: "Vercel", icon: "SiVercel", tier: "proficient" },
      { name: "Google Analytics", icon: "SiGoogleanalytics", tier: "familiar" },
      { name: "SEO / Lighthouse", icon: "SiLighthouse", tier: "familiar" },
    ],
  },
  {
    id: "workflow",
    title: "Project & Workflow",
    icon: "SiJira",
    skills: [
      { name: "Asana", icon: "SiAsana", tier: "proficient" },
      { name: "Trello", icon: "SiTrello", tier: "proficient" },
      { name: "Jira", icon: "SiJira", tier: "proficient" },
      { name: "Agile", icon: "SiScrumalliance", tier: "proficient" },
      { name: "Sprint Workflow", icon: "SiLinear", tier: "proficient" },
      { name: "Documentation", icon: "SiConfluence", tier: "proficient" },
    ],
  },
  {
    id: "business-system",
    title: "ERP & Business Systems",
    icon: "SiOdoo",
    skills: [
      { name: "Odoo", icon: "SiOdoo", tier: "familiar" },
      { name: "ADempiere", icon: "SiApache", tier: "familiar" },
      { name: "Netsuite", icon: "SiOracle", tier: "familiar" },
      { name: "ERP Data Validation", icon: "SiDatabricks", tier: "proficient" },
      { name: "Business Process Mapping", icon: "SiMiro", tier: "proficient" },
    ],
  },
];
