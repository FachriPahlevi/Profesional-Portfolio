import type { Metadata } from "next";
import { site } from "@/constants/site";
import { AppPreferencesProvider } from "@/i18n/use-translation";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Fachri | Fullstack Developer for Booking, CMS & Dashboard Systems",
    template: "%s | Fachri",
  },
  description:
    "Fullstack developer building booking platforms, CMS dashboards, APIs, and maintainable product workflows with Next.js, NestJS, Prisma, and Supabase.",
  keywords: [
    "Fullstack Developer Indonesia",
    "Next.js Developer",
    "NestJS Developer",
    "Supabase Developer",
    "Portfolio CMS",
    "Figma to Next.js",
    "React Bug Fixing",
    "Next.js Performance Optimization",
    "AI Chatbot Integration",
    "n8n Automation",
    "Booking Platform Developer",
    "Dashboard Developer",
    "Admin Dashboard Developer",
    "Vercel Deployment",
    "Surabaya Fullstack Developer",
  ],
  authors: [{ name: site.owner, url: site.url }],
  creator: site.owner,
  publisher: site.owner,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: site.url,
    title: "Fachri | Fullstack Product Systems Developer",
    description:
      "I build Next.js websites, fullstack dashboards, booking apps, automation workflows, AI integrations, APIs, database schemas, and deployment-ready systems.",
    siteName: "Fachri.dev",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fachri | Fullstack Product Systems Developer",
    description:
      "Next.js, React, NestJS, Supabase, Prisma, automation, AI integrations, deployment, SEO, and product workflows for client-ready builds.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.owner,
  alternateName: site.brand,
  url: site.url,
  email: site.email,
  jobTitle: "Fullstack Developer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Surabaya",
    addressRegion: "Jawa Timur",
    addressCountry: "ID",
  },
  knowsAbout: [
    "Next.js",
    "React",
    "TypeScript",
    "NestJS",
    "Prisma",
    "Supabase",
    "PostgreSQL",
    "Docker",
    "SEO",
    "Figma to Next.js",
    "React bug fixing",
    "Performance optimization",
    "Vercel deployment",
    "Automation workflows",
    "OpenAI API integration",
    "Booking platforms",
    "CMS dashboards",
  ],
  makesOffer: [
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Fullstack product system development",
        description:
          "Client-ready Next.js websites, booking platforms, CMS dashboards, APIs, automation workflows, AI integrations, database schemas, and deployment handoff.",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <AppPreferencesProvider>{children}</AppPreferencesProvider>
      </body>
    </html>
  );
}
