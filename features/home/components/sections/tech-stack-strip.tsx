"use client";

import { motion } from "framer-motion";
import { techStack } from "@/constants/site";
import { fadeUp, stagger } from "../shared/motion";
import { SkillIcon } from "../shared/skill-icon";

export function TechStackStrip() {
  return (
    <section className="ag-section-bg relative z-10 bg-[#fbfaf8] px-4 py-6 sm:px-8">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="mx-auto flex max-w-[1440px] flex-wrap justify-center gap-1 border-y border-black/8 py-4 sm:gap-2"
      >
        {techStack.map((tech) => (
          <motion.span
            key={tech.name}
            variants={fadeUp}
            whileHover={{ y: -3, color: "#202124" }}
            className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-[#5f6368] transition-colors hover:text-[#202124] sm:px-4 sm:py-3"
          >
            <SkillIcon name={tech.icon} />
            {tech.name}
          </motion.span>
        ))}
      </motion.div>
    </section>
  );
}
