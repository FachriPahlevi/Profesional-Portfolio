import { site } from "@/constants/site";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background py-12 text-center text-sm text-muted">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-surface border border-border text-foreground font-bold">
              {site.brand.charAt(0)}
            </span>
            <span className="font-medium text-foreground">{site.brand}</span>
          </div>
          
          <p>
            &copy; {currentYear} {site.owner}. All rights reserved.
          </p>
          
          <div className="flex gap-4">
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors">
              LinkedIn
            </a>
            <a href={site.github} target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors">
              GitHub
            </a>
            <a href={`mailto:${site.email}`} className="hover:text-foreground transition-colors">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
