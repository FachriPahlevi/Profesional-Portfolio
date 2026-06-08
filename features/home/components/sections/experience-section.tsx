"use client";

import { motion } from "framer-motion";
import { TbBuildingCommunity } from "react-icons/tb";
import { SectionTag } from "@/components/ui/section-tag";
import { getExperiences } from "@/data/experience";
import { useLanguage } from "@/context/language-context";

export function ExperienceSection() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="scroll-mt-24 py-24 lg:py-32 relative overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="flex flex-col items-start max-w-3xl mb-16 relative z-10">
          <span className="section-number">04 — Experience</span>
          <SectionTag className="mb-6">{t.experience.tag}</SectionTag>
          <h2 className="section-title">{t.experience.title}</h2>
          <p className="section-subtitle">
            {t.experience.subtitle}
          </p>
        </div>

        <div className="relative max-w-4xl z-10">
          {/* Vertical Line */}
          <div className="absolute left-[39px] top-4 bottom-4 w-px bg-border hidden sm:block"></div>

          <div className="space-y-12">
            {getExperiences(t).map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ type: "spring", stiffness: 100, damping: 25, delay: index * 0.07 }}
                className="relative sm:pl-24"
              >
                {/* Timeline Dot & Logo */}
                <div className="hidden sm:flex absolute left-[20px] top-0 h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface shadow-[0_0_15px_rgba(56,189,248,0.3)] animate-pulse">
                  {exp.logo ? (
                    <img src={exp.logo} alt={exp.company} className="w-6 h-6 object-contain rounded-sm" />
                  ) : (
                    <span className="text-accent font-bold text-lg">{exp.company.charAt(0)}</span>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-4 gap-2">
                  <div className="flex items-center gap-3">
                    {/* Mobile Logo */}
                    <div className="sm:hidden flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface shrink-0">
                      {exp.logo ? (
                        <img src={exp.logo} alt={exp.company} className="w-6 h-6 object-contain rounded-sm" />
                      ) : (
                        <span className="text-accent font-bold text-lg">{exp.company.charAt(0)}</span>
                      )}
                    </div>
                    <h3 className="text-xl font-semibold tracking-tight text-foreground">{exp.role}</h3>
                  </div>
                  <span className="text-sm font-mono text-accent bg-accent/10 px-3 py-1 rounded-full w-fit shrink-0">
                    {exp.period}
                  </span>
                </div>
                
                <div className="flex flex-wrap items-center gap-3 text-sm text-muted mb-6">
                  <span className="font-semibold text-foreground/80 flex items-center gap-1">
                    <TbBuildingCommunity size={16} /> {exp.company}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-border hidden sm:block"></span>
                  <span>{exp.location}</span>
                  <span className="w-1 h-1 rounded-full bg-border"></span>
                  <span className="capitalize px-2 py-0.5 rounded bg-surface border border-border/50 text-xs text-muted">
                    {exp.type}
                  </span>
                </div>

                <div className="group relative glass-panel p-6 sm:p-8 transition-colors overflow-hidden card-hover">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  <div className="relative z-10 mb-4">
                    <p className="text-sm font-bold text-foreground mb-2">{t.experience.overview}</p>
                    <p className="card-desc text-muted">
                      {exp.overview}
                    </p>
                  </div>

                  <p className="relative z-10 text-sm font-bold text-foreground mb-3">{t.experience.keyContributions}</p>
                  <ul className="space-y-3 mb-6">
                    {exp.keyContributions.map((resp, i) => (
                      <li key={i} className="flex items-start text-muted text-sm sm:text-base">
                        <span className="mr-3 mt-2 flex h-1.5 w-1.5 shrink-0 rounded-full bg-accent"></span>
                        <span className="card-desc text-muted">{resp}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mb-6 mt-6 p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                    <p className="text-sm font-bold text-foreground mb-2 flex items-center gap-2">
                      <span className="text-emerald-400">⚡</span> {t.experience.businessImpact}
                    </p>
                    <p className="text-sm text-emerald-300 leading-[1.7]">{exp.impact}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map(tech => (
                      <span key={tech} className="text-xs font-mono text-muted bg-surface px-2 py-1 rounded border border-border">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
