export const site = {
  brand: "Fachri",
  owner: "Nurfachrial Isnan Pahlevi",
  email: "nurfachrialisnan@gmail.com",
  url: "https://fachri.dev",
  location: "Surabaya, Jawa Timur, Indonesia",
  tagline:
    "Next.js, fullstack web apps, dashboards, automation, and AI integrations for small businesses.",
};


export const navigationItems = [
  { label: "Home", href: "#" },
  { label: "Offers", href: "#offers" },
  { label: "Work", href: "#projects" },
  { label: "Process", href: "#process" },
];

export const techStack = [
  { name: "Next.js", icon: "nextjs" },
  { name: "React", icon: "react" },
  { name: "TypeScript", icon: "typescript" },
  { name: "Tailwind CSS", icon: "tailwind" },
  { name: "NestJS", icon: "nestjs" },
  { name: "Prisma", icon: "prisma" },
  { name: "Supabase", icon: "database" },
  { name: "PostgreSQL", icon: "sqlite" },
  { name: "Docker", icon: "docker" },
  { name: "GitHub Actions", icon: "githubActions" },
] as const;

export const metrics = [
  {
    value: "8+",
    label: "Product workflows",
    description: "Booking, ERP support, dashboards, and internal operations.",
  },
  {
    value: "18",
    label: "Core capabilities",
    description: "Frontend, backend, database, DevOps, SEO, and ERP mapping.",
  },
  {
    value: "4",
    label: "Featured builds",
    description: "Selected projects with real users, constraints, and outcomes.",
  },
];

export const projects = [
  {
    title: "UISICORE Platform",
    type: "Academic platform",
    description:
      "A structured platform for consultation, research, and academic workflows with clean module boundaries.",
    stack: "Laravel · React · MySQL",
  },
  {
    title: "Sales Promotion Monitoring",
    type: "Operational dashboard",
    description:
      "A monitoring dashboard for transactions, approvals, and sales promotion performance tracking.",
    stack: "Laravel · React · MySQL",
  },
  {
    title: "Kapal Santai",
    type: "Travel booking platform",
    description:
      "A travel booking experience for Labuan Bajo boat trips, covering search, booking, payment, voucher, and support workflows.",
    stack: "Next.js · NestJS · PostgreSQL",
    url: "https://kapalsantai.com/id",
    image: "/images/Portfolio/image.png",
  },
];

export const skills = [
  {
    title: "Frontend Systems",
    items: [
      { name: "Next.js", icon: "nextjs" },
      { name: "React", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Tailwind CSS", icon: "tailwind" },
    ],
  },
  {
    title: "Backend Architecture",
    items: [
      { name: "NestJS", icon: "nestjs" },
      { name: "Laravel", icon: "laravel" },
      { name: "REST API", icon: "api" },
      { name: "Prisma", icon: "prisma" },
    ],
  },
  {
    title: "Delivery & Operations",
    items: [
      { name: "Docker", icon: "docker" },
      { name: "CI/CD", icon: "pipeline" },
      { name: "GitHub Actions", icon: "githubActions" },
      { name: "SEO", icon: "search" },
    ],
  },
  {
    title: "Business Platforms",
    items: [
      { name: "Odoo", icon: "erp" },
      { name: "NetSuite Oracle", icon: "oracle" },
      { name: "Adempiere", icon: "database" },
      { name: "ERP Mapping", icon: "workflow" },
    ],
  },
];

export const services = [
  {
    title: "Figma to Next.js Website",
    description:
      "Responsive React/Next.js pages from Figma or rough references, built with clean layout, SEO metadata, and mobile-first polish.",
    preview: "interface",
  },
  {
    title: "Fullstack Web App Modules",
    description:
      "Booking, CRM, admin dashboard, internal tool, auth, REST API, Prisma schema, and PostgreSQL/Supabase integration.",
    preview: "modules",
  },
  {
    title: "Automation & AI Integration",
    description:
      "Website forms, webhooks, email, Google Sheets, n8n-style workflows, OpenAI chatbot, and AI-assisted business processes.",
    preview: "workflow",
  },
];

export const experiences = [
  {
    company: "PT. Agatos Multi Solusi",
    role: "Fullstack Developer",
    period: "Jan 2026 - Now",
    description:
      "SQL business logic, data integrity, query optimization, and production issue handling.",
  },
  {
    company: "PT. Guide Santai Service",
    role: "Fullstack Developer",
    period: "Aug 2025 - Now",
    description:
      "Next.js booking interface, NestJS API integration, refund and voucher workflows.",
  },
  {
    company: "Blimbing Digital",
    role: "Fullstack Developer",
    period: "Feb 2024 - Oct 2025",
    description:
      "Corporate sites, school systems, recruitment portals, SEO, and Midtrans integration.",
  },
];

export const processSteps = [
  "Map the workflow",
  "Design the data flow",
  "Build small modules",
  "Ship, measure, refine",
];

export const blogPosts = [
  {
    title: "Designing clean fullstack modules",
    description:
      "Separating responsibilities between interface, API, database, and deployment layers.",
  },
  {
    title: "Prisma and Supabase for portfolio CMS architecture",
    description:
      "How a small CMS can still practice production-style schema, seed, and deployment habits.",
  },
];
