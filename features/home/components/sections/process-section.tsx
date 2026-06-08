"use client";

import { motion } from "framer-motion";
import { SectionTag } from "@/components/ui/section-tag";
import { processSteps } from "@/constants/site";

export function ProcessSection() {
  return (
    <section id="process" className="scroll-mt-24 py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 lg:mb-24">
          <SectionTag className="mb-6">Development Workflow</SectionTag>
          <h2 className="section-title">How I Approach Development</h2>
          <p className="section-subtitle">
            A structured workflow I use to understand requirements, build reliable interfaces, and deliver maintainable web applications.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((item, index) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07, duration: 0.5 }}
              className="relative flex flex-col p-8 glass-panel group card-hover"
            >
              <span className="absolute -top-4 -left-4 text-6xl font-black text-surface-hover/50 group-hover:text-accent/20 transition-colors pointer-events-none">
                {item.step}
              </span>
              <h3 className="text-xl font-bold text-foreground mb-3 relative z-10 mt-2">
                {item.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed relative z-10">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
