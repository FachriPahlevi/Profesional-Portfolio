"use client";

import { motion } from "framer-motion";
import { TbCode, TbCpu, TbRocket } from "react-icons/tb";
import { SectionTag } from "@/components/ui/section-tag";
import { useLanguage } from "@/context/language-context";

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="scroll-mt-24 bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid gap-16 lg:grid-cols-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            {/* Professional Profile Visual Placeholder */}
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[400px] overflow-hidden rounded-2xl border border-border bg-card shadow-[0_0_40px_rgba(56,189,248,0.1)] group">
              <div className="absolute inset-0 bg-gradient-to-tr from-accent/30 via-transparent to-blue-500/10 z-10 pointer-events-none mix-blend-overlay group-hover:opacity-70 transition-opacity duration-500" />
              
              <img 
                src="/images/fachri-foto.png" 
                alt="Fachri" 
                className="absolute inset-0 w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-105"
              />
              
              <div className="absolute bottom-6 left-6 right-6 z-20 glass-panel p-4 flex items-center justify-between card-hover">
                <div>
                  <h3 className="font-bold text-foreground">Fachri</h3>
                  <p className="text-xs text-muted">Fullstack Developer</p>
                </div>
                <div className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center border border-accent/30">
                  <span className="text-accent text-lg">⚡</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            <span className="section-number">06 — About</span>
          <SectionTag className="mb-6">{t.about.tag}</SectionTag>
            
            <div className="mt-4 space-y-6 text-lg text-muted leading-relaxed">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-3 w-full">
              <div className="group relative flex flex-col gap-3 p-5 glass-panel overflow-hidden card-hover">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-surface border border-border text-accent group-hover:scale-110 transition-transform duration-300 relative z-10">
                  <TbCode size={20} />
                </div>
                <h4 className="card-title relative z-10">{t.about.cards[0].title}</h4>
                <p className="card-desc relative z-10">{t.about.cards[0].desc}</p>
              </div>
              <div className="group relative flex flex-col gap-3 p-5 glass-panel overflow-hidden card-hover">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-surface border border-border text-accent group-hover:scale-110 transition-transform duration-300 relative z-10">
                  <TbCpu size={20} />
                </div>
                <h4 className="card-title relative z-10">{t.about.cards[1].title}</h4>
                <p className="card-desc relative z-10">{t.about.cards[1].desc}</p>
              </div>
              <div className="group relative flex flex-col gap-3 p-5 glass-panel overflow-hidden card-hover">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-surface border border-border text-accent group-hover:scale-110 transition-transform duration-300 relative z-10">
                  <TbRocket size={20} />
                </div>
                <h4 className="card-title relative z-10">{t.about.cards[2].title}</h4>
                <p className="card-desc relative z-10">{t.about.cards[2].desc}</p>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
