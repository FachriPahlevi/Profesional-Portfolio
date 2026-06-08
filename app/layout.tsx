import type { Metadata } from "next";
import { Inter } from 'next/font/google';
import { site } from "@/constants/site";

const inter = Inter({ 
  subsets: ['latin'], 
  weight: ['400', '500', '600', '700', '800', '900'], 
  variable: '--font-inter', 
  display: 'swap' 
});
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/context/language-context";
import "./globals.css";

// TODO: Add /public/og-image.png — recommended size 1200x630px

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Fachri — Fullstack Developer Portfolio",
    template: "%s | Fachri — Fullstack Developer Portfolio",
  },
  description: "Professional profile and portfolio of Fachri, a Fullstack Developer focused on web applications, dashboards, backend integration, SQL workflows, REST API, and business systems.",
  keywords: [
    "Fullstack Developer",
    "IT Developer",
    "Frontend Engineer",
    "React Developer",
    "Next.js Developer",
    "Laravel Developer",
    "Dashboard Developer",
    "Business Systems",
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
    title: "Fachri — Fullstack Developer Portfolio",
    description: "Professional profile and portfolio of Fachri, a Fullstack Developer focused on web applications, dashboards, backend integration, SQL workflows, REST API, and business systems.",
    siteName: site.brand,
    locale: "en_US",
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Fachri - Fullstack Developer' }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fachri — Fullstack Developer Portfolio",
    description: "Professional profile and portfolio of Fachri, a Fullstack Developer focused on web applications, dashboards, backend integration, SQL workflows, REST API, and business systems.",
  },
  robots: {
    index: true,
    follow: true,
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
  sameAs: [site.linkedin, site.github],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-accent selection:text-accent-foreground relative">
        <LanguageProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >

            {children}
            
            {/* Global Bottom Screen Blur (Modern SaaS Aesthetic) */}
            <div className="pointer-events-none fixed bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent z-30 backdrop-blur-[1px] [mask-image:linear-gradient(to_top,black_20%,transparent)]" />
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
