import { projects, techStack } from "@/constants/site";
import type { PortfolioProject } from "@/types/portfolio";

export type ProjectItem = {
  title: string;
  type: string;
  description: string;
  stack: string;
  image?: string;
  url?: string;
};

export const skillRiver = [...techStack, ...techStack, ...techStack];

export const freelanceOffers = [
  {
    title: "Figma to Next.js website",
    market: "Fast starter gig",
    description:
      "Convert your Figma, wireframe, or rough idea into a responsive Next.js + Tailwind website with clean components, SEO setup, and deployment guidance.",
    outcome: "Landing page, company site, portfolio, SaaS page",
    stack: "Next.js · React · TypeScript · Tailwind",
    icon: "nextjs",
  },
  {
    title: "Bug fixing, speed, and SEO",
    market: "Quick win service",
    description:
      "Fix React/Next.js bugs, hydration errors, broken API calls, deployment issues, Core Web Vitals, metadata, sitemap, robots, and schema markup.",
    outcome: "Before-after fixes clients can verify",
    stack: "React · Next.js · Lighthouse · SEO",
    icon: "search",
  },
  {
    title: "Fullstack dashboard or booking app",
    market: "Mid-size project",
    description:
      "Build a booking system, admin dashboard, CRM, internal tool, or SaaS MVP with API, auth flow, PostgreSQL/Supabase, and deployment-ready handoff.",
    outcome: "Client-ready web app foundation",
    stack: "Next.js · NestJS · Prisma · PostgreSQL",
    icon: "database",
  },
  {
    title: "Automation and AI integration",
    market: "Higher value add-on",
    description:
      "Connect forms, email, Google Sheets, webhook, CRM, or OpenAI API so clients save manual work and turn website traffic into useful actions.",
    outcome: "Workflow automation that reduces admin work",
    stack: "API · Webhooks · n8n-style flows · OpenAI",
    icon: "robot",
  },
];

export const processSteps = [
  {
    label: "01",
    title: "Make the scope obvious",
    text: "You get a clear build map before code starts: user flow, feature priority, data rules, and what should ship first.",
  },
  {
    label: "02",
    title: "Build with fewer surprises",
    text: "Interface states, API contracts, database structure, permissions, and deployment needs are designed as one system.",
  },
  {
    label: "03",
    title: "Launch with confidence",
    text: "You receive usable modules with validations, seed data, error handling, environment setup, and practical handoff notes.",
  },
];

export const clientPromises = [
  "Clear weekly progress",
  "Readable fullstack code",
  "Database-first thinking",
  "Deployment-ready handoff",
  "SEO and performance basics",
  "Business-friendly documentation",
];

const projectPreviewImages: Record<string, string> = {
  "Kapal Santai": "/images/Portfolio/image.png",
};

export function mapPortfolioProject(project: PortfolioProject): ProjectItem {
  return {
    title: project.title,
    type: project.isFeatured ? "Featured build" : "Product build",
    description: project.description,
    stack: project.techStack?.replaceAll(",", " ·") ?? "Fullstack delivery",
    url: project.demoUrl ?? undefined,
    image: project.imageUrl ?? projectPreviewImages[project.title],
  };
}

export const fallbackProjects: ProjectItem[] = projects.map((project) => ({
  ...project,
}));
