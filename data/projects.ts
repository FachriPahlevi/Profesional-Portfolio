export interface Project {
  id: number;
  title: string;
  category: string;
  context: string;
  responsibilities: string[];
  impact: string;
  description: string;
  tech: string[];
  role: string;
  year: number;
  image?: string;
  url?: string;
  github?: string;
  gradient: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Kapal Santai — Boat Booking Platform",
    category: "Travel & Booking",
    context:
      "A travel business needed a digital platform to manage trip booking, guest check-in, and booking workflows.",
    responsibilities: [
      "Built responsive booking interfaces using Next.js and TypeScript.",
      "Integrated frontend modules with NestJS REST APIs.",
      "Implemented guest check-in, voucher redemption, and refund workflows.",
      "Improved frontend responsiveness for mobile booking experience."
    ],
    impact:
      "Delivered production-ready features supporting real customer booking operations.",
    description:
      "A modern trip booking platform with schedule management, check-in flow, and responsive user experience.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "NestJS", "PostgreSQL"],
    role: "Fullstack Developer",
    year: 2025,
    image: "/images/Portfolio/image.png",
    url: "https://kapalsantai.com/id",
    gradient: "from-blue-950 via-indigo-950 to-slate-900",
    featured: true,
  },
  {
    id: 2,
    title: "ERP Migration & Business Data Support",
    category: "ERP / Business System",
    context:
      "Supported ERP migration and data validation across business modules such as finance, purchasing, sales, and inventory.",
    responsibilities: [
      "Assisted business data mapping and validation.",
      "Checked data consistency across ERP modules.",
      "Supported transition from legacy/business systems into ERP workflows.",
      "Collaborated with business users and technical teams."
    ],
    impact:
      "Helped improve data readiness and business process transition during ERP migration.",
    description:
      "ERP data validation and migration support across finance, purchasing, sales, and accounting modules.",
    tech: ["Odoo", "Adempiere", "SQL", "Data Mapping", "Business Analysis"],
    role: "IT ERP Project Support",
    year: 2024,
    gradient: "from-emerald-950 via-teal-950 to-slate-900",
    featured: true,
  },
  {
    id: 3,
    title: "Sales Promotion Monitoring Dashboard",
    category: "Admin Dashboard",
    context:
      "A business needed a centralized dashboard to monitor sales promotion performance, transaction approvals, and operational data in real time.",
    responsibilities: [
      "Built a responsive dashboard with charts, data tables, and filters.",
      "Implemented approval workflows for management oversight.",
      "Integrated React frontend with Laravel backend and MySQL database.",
      "Surfaced key business metrics through interactive Chart.js visualizations."
    ],
    impact:
      "Reduced time spent on manual reporting and streamlined management monitoring.",
    description:
      "A dashboard for monitoring sales promotion data with charts, filters, and visual reporting.",
    tech: ["Laravel", "React", "Chart.js", "MySQL", "TypeScript"],
    role: "Fullstack Developer",
    year: 2025,
    gradient: "from-amber-950 via-orange-950 to-slate-900",
    featured: true,
  },
  {
    id: 9,
    title: "Nestle Production Monitoring — Alarm & Email Notification System",
    category: "Industrial Integration",
    context: "",
    responsibilities: [],
    impact: "",
    description: "",
    tech: [".NET", "C#", "SQL Server", "SMTP", "Windows Service"],
    role: "Developer (PT Agatos Multi Solusi)",
    year: 2026,
    gradient: "from-red-950 via-rose-950 to-slate-900",
    featured: true,
  },
  {
    id: 10,
    title: "Ultra Jaya — Internal Reporting System",
    category: "Business Intelligence",
    context: "",
    responsibilities: [],
    impact: "",
    description: "",
    tech: ["SQL Server", "Stored Procedures", "Web Reporting", "Data Consolidation"],
    role: "Developer (PT Agatos Multi Solusi)",
    year: 2026,
    gradient: "from-blue-950 via-sky-950 to-slate-900",
    featured: true,
  },
  {
    id: 4,
    title: "Digital Queue Management System",
    category: "Real-time System",
    context:
      "A business needed to replace their manual queue process with a digital system that updates in real time and improves customer flow.",
    responsibilities: [
      "Developed a real-time queue system with WebSocket-based live updates.",
      "Built a queue display dashboard and an operator control panel.",
      "Integrated Laravel backend to manage queue state and history.",
      "Ensured seamless real-time communication between multiple clients."
    ],
    impact:
      "Eliminated queue confusion and improved customer experience with live tracking.",
    description:
      "A real-time digital queue system with WebSocket-based updates and responsive dashboard interface.",
    tech: ["React", "WebSocket", "Laravel", "MySQL"],
    role: "Fullstack Developer",
    year: 2025,
    gradient: "from-cyan-950 via-blue-950 to-slate-900",
  },
  {
    id: 5,
    title: "Company Website Redesign",
    category: "Company Profile",
    context:
      "An existing company website had outdated design, poor Core Web Vitals scores, and was not generating organic traffic effectively.",
    responsibilities: [
      "Redesigned the website with a modern UI using Tailwind CSS.",
      "Implemented technical SEO and optimized page speed.",
      "Added structured data for better search visibility.",
      "Integrated Strapi headless CMS for content management."
    ],
    impact:
      "Improved Lighthouse scores significantly and established a professional online presence.",
    description:
      "A company profile website redesign focused on SEO, Core Web Vitals, and organic traffic growth.",
    tech: ["Laravel", "React", "Strapi", "SEO", "Tailwind CSS"],
    role: "Fullstack Developer",
    year: 2024,
    gradient: "from-slate-800 via-zinc-900 to-slate-900",
  },
  {
    id: 6,
    title: "Email Alarm Notification System",
    category: "Internal Tool",
    context:
      "An operations team needed automated email alerts when system thresholds were breached, with a clear interface to configure and monitor alarms.",
    responsibilities: [
      "Built a Windows-compatible alarm notification interface.",
      "Integrated SMTP email for automated alert delivery.",
      "Developed configurable alert rules and notification history tracking.",
      "Ensured reliable background execution as a Windows Service."
    ],
    impact:
      "Enabled the operations team to receive timely alerts and act on system issues faster.",
    description:
      "A Windows-based alarm notification interface for monitoring and sending SMTP email alerts.",
    tech: ["React", "TypeScript", "SMTP", "Windows Service"],
    role: "Frontend & Integration Developer",
    year: 2026,
    gradient: "from-orange-950 via-red-950 to-slate-900",
  },
  {
    id: 7,
    title: "Drone Rental Mobile Application",
    category: "Mobile App",
    context:
      "An agriculture services company needed a mobile app for customers to browse drone rental options and book services on demand.",
    responsibilities: [
      "Developed a cross-platform mobile application using Flutter.",
      "Built service catalog and booking flow interfaces.",
      "Integrated mobile app with a Laravel REST API backend.",
      "Collaborated with backend team to structure data models."
    ],
    impact:
      "Delivered a functional booking app prototype demonstrated to potential clients.",
    description:
      "A mobile application for drone rental and agriculture-related service booking.",
    tech: ["Flutter", "Laravel", "REST API", "PostgreSQL"],
    role: "Fullstack Intern",
    year: 2024,
    gradient: "from-green-950 via-emerald-950 to-slate-900",
  },
  {
    id: 8,
    title: "Developer Portfolio Website",
    category: "Personal Project",
    context:
      "Needed a professional online presence that clearly communicates technical capabilities, real project experience, and positions me for HR opportunities.",
    responsibilities: [
      "Designed and built a premium dark-theme portfolio with structured sections.",
      "Implemented responsive layouts and smooth Framer Motion animations.",
      "Optimized for SEO with proper metadata and Open Graph tags.",
      "Deployed a production-ready Next.js application on Vercel."
    ],
    impact:
      "Created a comprehensive career profile that effectively presents professional capabilities.",
    description:
      "A personal developer portfolio focused on performance, clean UI, SEO, and project presentation.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    role: "Frontend Developer",
    year: 2026,
    gradient: "from-purple-950 via-pink-950 to-slate-900",
  },
];

export const getProjects = (t: any): Project[] => {
  return projects.map((p, i) => {
    const item = t.projects?.items?.[i];
    if (!item) return p;
    return {
      ...p,
      title: item.title || p.title,
      category: item.category || p.category,
      context: item.context || p.context,
      responsibilities: item.responsibilities || p.responsibilities,
      impact: item.impact || p.impact,
      description: item.description || p.description,
      role: item.role || p.role,
    };
  });
};
