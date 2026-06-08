export interface Service {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export const getServices = (t: any): Service[] => [
  {
    id: 1,
    icon: "monitor",
    title: t.expertiseItems?.items?.[0]?.title || "Frontend Development",
    description: t.expertiseItems?.items?.[0]?.description || "Building responsive, maintainable, and accessible user interfaces using React, Next.js, TypeScript, and Tailwind CSS.",
  },
  {
    id: 2,
    icon: "plug",
    title: t.expertiseItems?.items?.[1]?.title || "Backend Integration",
    description: t.expertiseItems?.items?.[1]?.description || "Working with REST APIs, authentication flows, data handling, and backend-connected frontend applications.",
  },
  {
    id: 3,
    icon: "layout-dashboard",
    title: t.expertiseItems?.items?.[2]?.title || "Business Web Applications",
    description: t.expertiseItems?.items?.[2]?.description || "Developing dashboards, booking systems, internal tools, and workflow-based web applications for operational needs.",
  },
  {
    id: 4,
    icon: "server",
    title: t.expertiseItems?.items?.[3]?.title || "ERP & Business Systems",
    description: t.expertiseItems?.items?.[3]?.description || "Supporting ERP migration, data validation, business process mapping, and operational system workflows.",
  },
  {
    id: 5,
    icon: "rocket",
    title: t.expertiseItems?.items?.[4]?.title || "Performance & SEO",
    description: t.expertiseItems?.items?.[4]?.description || "Improving website performance, Core Web Vitals, page structure, and technical SEO readiness.",
  },
  {
    id: 6,
    icon: "calendar-check",
    title: t.expertiseItems?.items?.[5]?.title || "Remote Collaboration",
    description: t.expertiseItems?.items?.[5]?.description || "Working with teams through documentation, task tracking, Git workflow, and async communication.",
  },
];
