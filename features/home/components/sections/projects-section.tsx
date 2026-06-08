"use client";

import { motion } from "framer-motion";
import { TbArrowUpRight, TbBrandGithub } from "react-icons/tb";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SectionTag } from "@/components/ui/section-tag";
import { getProjects } from "@/data/projects";
import { useLanguage } from "@/context/language-context";

export function ProjectsSection() {
  const { t } = useLanguage();
  const localizedProjects = getProjects(t);

  return (
    <section id="projects" className="scroll-mt-24 bg-surface/30 py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="flex flex-col items-start max-w-3xl">
          <span className="section-number">03 — Projects</span>
          <SectionTag className="mb-6">{t.projects.tag}</SectionTag>
          <h2 className="section-title">{t.projects.title}</h2>
          <p className="section-subtitle">
            {t.projects.subtitle}
          </p>
        </div>

        <div className="mt-16 space-y-12 lg:space-y-24">
          {localizedProjects.filter(p => p.featured).map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ type: "spring", stiffness: 70, damping: 20 }}
              className="grid gap-8 lg:grid-cols-12 lg:gap-12 items-center"
            >
              {/* Project Image/Visual Container */}
              <div className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-card shadow-[0_0_40px_rgba(56,189,248,0.1)] hover:shadow-[0_0_60px_rgba(56,189,248,0.2)] transition-shadow duration-500">
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20`} />
                  {/* Decorative browser bar */}
                  <div className="absolute top-0 inset-x-0 h-10 border-b border-border bg-background/50 backdrop-blur-sm flex items-center px-4 gap-2 z-20">
                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                  </div>
                  
                  {project.image ? (
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="absolute inset-0 top-10 h-[calc(100%-40px)] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105 z-10"
                    />
                  ) : (
                    <div className="absolute inset-0 top-10 flex flex-col p-6 z-10 bg-surface border-t border-border">
                      {/* Enhanced Dashboard Mockup Fallback */}
                      <div className="flex gap-4 w-full h-full">
                        {/* Sidebar */}
                        <div className="w-1/4 h-full bg-background rounded-lg border border-border flex flex-col p-3 gap-2 shadow-sm">
                          <div className="w-full h-6 bg-surface rounded border border-border/50 mb-2"></div>
                          <div className="w-3/4 h-3 bg-surface rounded"></div>
                          <div className="w-2/3 h-3 bg-surface rounded"></div>
                          <div className="w-3/4 h-3 bg-surface rounded"></div>
                        </div>
                        {/* Main Content Area */}
                        <div className="w-3/4 h-full flex flex-col gap-4">
                          {/* Topbar/Header */}
                          <div className="w-full h-12 bg-background rounded-lg border border-border flex items-center px-4 shadow-sm justify-between">
                            <div className="w-32 h-4 bg-surface rounded"></div>
                            <div className="w-8 h-8 bg-surface rounded-full"></div>
                          </div>
                          {/* Content Cards */}
                          <div className="flex gap-4 h-1/3">
                            <div className="w-1/2 bg-background rounded-lg border border-border p-3 shadow-sm flex flex-col justify-between">
                              <div className="w-1/2 h-3 bg-surface rounded"></div>
                              <div className="w-1/4 h-6 bg-surface rounded mt-auto"></div>
                            </div>
                            <div className="w-1/2 bg-background rounded-lg border border-border p-3 shadow-sm flex flex-col justify-between">
                              <div className="w-1/2 h-3 bg-surface rounded"></div>
                              <div className="w-1/4 h-6 bg-surface rounded mt-auto"></div>
                            </div>
                          </div>
                          {/* Data Table Area */}
                          <div className="w-full flex-1 bg-background rounded-lg border border-border p-3 shadow-sm flex flex-col gap-2">
                            <div className="w-1/3 h-4 bg-surface rounded mb-2"></div>
                            <div className="w-full h-3 bg-surface rounded"></div>
                            <div className="w-full h-3 bg-surface rounded"></div>
                            <div className="w-full h-3 bg-surface rounded"></div>
                            <div className="w-full h-3 bg-surface rounded"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-background/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-30 flex items-center justify-center backdrop-blur-sm">
                    {project.url && (
                      <Button asChild className="rounded-full font-semibold">
                        <a href={project.url} target="_blank" rel="noreferrer">
                          View Live Project <TbArrowUpRight className="ml-2 h-4 w-4" />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              {/* Project Details */}
              <div className={`lg:col-span-5 flex flex-col ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-sm font-bold uppercase tracking-wider text-accent">{project.category}</span>
                  <span className="h-1 w-1 rounded-full bg-border"></span>
                  <span className="text-sm text-muted-secondary font-mono">{project.year}</span>
                </div>
                
                <h3 className="text-2xl lg:text-3xl font-bold tracking-tight text-foreground mb-4">{project.title}</h3>
                
                <p className="text-sm font-semibold text-accent mb-6 flex items-center">
                  Role: {project.role}
                </p>

                <div className="space-y-6 mb-8">
                  <div>
                    <h4 className="text-sm font-bold text-foreground mb-2 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse"></span> {t.projects.context}
                    </h4>
                    <p className="card-desc text-muted">{project.context}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-foreground mb-2 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span> {t.projects.responsibilities}
                    </h4>
                    <ul className="list-disc pl-5 space-y-1 card-desc text-muted">
                      {project.responsibilities.map((resp, i) => (
                        <li key={i}>{resp}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-foreground mb-2 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> {t.projects.impact}
                    </h4>
                    <p className="card-desc text-muted">{project.impact}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map(tech => (
                    <Badge key={tech} variant="outline" className="bg-background">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-4 mt-auto">
                  {project.url && (
                    <Button asChild>
                      <a href={project.url} target="_blank" rel="noreferrer">
                        Live Preview <TbArrowUpRight className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  )}
                  {project.github && (
                    <Button asChild variant="outline">
                      <a href={project.github} target="_blank" rel="noreferrer">
                        <TbBrandGithub className="mr-2 h-4 w-4" /> Source Code
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other Projects Grid */}
        <div className="mt-24">
          <h3 className="text-2xl font-bold mb-8">Other Notable Work</h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {localizedProjects.filter(p => !p.featured).map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group relative flex flex-col p-6 glass-panel overflow-hidden card-hover"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="relative z-10 flex justify-between items-start mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-accent">{project.category}</span>
                  {project.url && (
                    <a href={project.url} target="_blank" rel="noreferrer" className="text-muted hover:text-accent transition-colors">
                      <TbArrowUpRight size={20} />
                    </a>
                  )}
                </div>
                <h4 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">{project.title}</h4>
                <p className="text-sm text-muted mb-6 flex-1">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.slice(0, 3).map(tech => (
                    <span key={tech} className="text-xs font-mono text-muted bg-surface px-2 py-1 rounded">
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="text-xs font-mono text-muted bg-surface px-2 py-1 rounded">
                      +{project.tech.length - 3}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
