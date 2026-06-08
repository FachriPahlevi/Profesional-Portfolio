"use client";

import { motion } from "framer-motion";
import { techStack } from "@/constants/site";

export function TechStackStrip() {
  return (
    <div className="border-y border-border bg-surface/20 py-3 overflow-hidden flex [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <motion.div
        className="flex shrink-0 gap-6 sm:gap-12 pr-6 sm:pr-12"
        animate={{
          x: [0, -1035], // Approximate width to loop smoothly, CSS handles the rest
        }}
        transition={{
          duration: 40,
          ease: "linear",
          repeat: Infinity,
        }}
        style={{ display: "flex", width: "max-content" }}
      >
        {/* Repeat the stack 3 times to ensure a smooth continuous loop */}
        {[...techStack, ...techStack, ...techStack].map((tech, i) => (
          <div key={`${tech.name}-${i}`} className="flex items-center gap-3 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
            <span className="text-base sm:text-lg font-semibold tracking-tight text-foreground whitespace-nowrap">
              {tech.name}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
