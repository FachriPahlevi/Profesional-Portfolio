"use client";

import { motion } from "framer-motion";
import { highlights } from "@/constants/site";

export function TrustSection() {
  return (
    <section id="trust" className="scroll-mt-24 border-y border-border bg-surface/30 py-16">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Fullstack Web Development",
              description: "Experience building frontend interfaces and integrating them with backend APIs."
            },
            {
              title: "Business System Exposure",
              description: "Worked with ERP-related workflows, data validation, and business process mapping."
            },
            {
              title: "Production Project Experience",
              description: "Built real-world booking platforms, dashboards, and internal tools used for business operations."
            },
            {
              title: "Remote Collaboration",
              description: "Experienced working remotely with documentation, Git workflow, and async communication."
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07, duration: 0.5 }}
              className="flex flex-col border-l-2 border-accent/50 pl-6 py-2"
            >
              <h3 className="text-lg font-bold tracking-wide text-foreground mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
