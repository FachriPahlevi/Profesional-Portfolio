"use client";

import { motion } from "framer-motion";
import { SectionTag } from "@/components/ui/section-tag";
import { skillCategories } from "@/data/skills";
import { useLanguage } from "@/context/language-context";

// Dynamically import all Simple Icons used in our data
import * as SiIcons from "react-icons/si";

export function SkillsSection() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="scroll-mt-24 bg-surface/30 py-24 border-y border-border">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="flex flex-col items-start max-w-3xl mb-16">
          <span className="section-number">05 — Skills</span>
          <SectionTag className="mb-6">{t.skills.tag}</SectionTag>
          <h2 className="section-title">{t.skills.title}</h2>
          <p className="section-subtitle">
            {t.skills.subtitle}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {skillCategories.map((category, index) => {
            // Get category icon
            const CategoryIcon = (SiIcons as any)[category.icon];

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 80, damping: 20, delay: index * 0.07 }}
                className="group relative glass-panel p-8 overflow-hidden card-hover"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="relative z-10 flex items-center gap-4 mb-8 pb-6 border-b border-border/50">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-surface text-accent border border-border group-hover:scale-110 transition-transform duration-300 shadow-[0_0_15px_rgba(56,189,248,0.1)]">
                    {CategoryIcon ? <CategoryIcon size={24} /> : <SiIcons.SiCodeigniter size={24} />}
                  </div>
                  <h3 className="card-title text-xl">{category.title}</h3>
                </div>

                <div className="relative z-10 flex flex-col gap-5">
                  {category.skills.map((skill) => {
                    const SkillIcon = (SiIcons as any)[skill.icon || ""];
                    return (
                      <div key={skill.name} className="flex items-center justify-between group/skill">
                        <div className="flex items-center gap-3">
                          <span className="text-muted group-hover/skill:text-accent transition-colors">
                            {SkillIcon ? <SkillIcon size={18} /> : <span className="w-4 h-4 rounded-full bg-border inline-block" />}
                          </span>
                          <span className="text-sm font-medium text-muted group-hover/skill:text-foreground transition-colors">
                            {skill.name}
                          </span>
                        </div>
                        {skill.tier && (
                          <span className={
                            skill.tier === 'proficient' 
                              ? 'text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-accent/15 text-accent border border-accent/30 tracking-wider uppercase'
                              : 'text-[10px] font-mono px-2 py-0.5 rounded border border-white/10 text-white/40 tracking-wider uppercase'
                          }>
                            {skill.tier}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
