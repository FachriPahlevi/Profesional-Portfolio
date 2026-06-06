"use client";

import { motion } from "framer-motion";
import { fadeUp } from "./motion";

export function SectionIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-120px" }}
      className="mx-auto mb-10 max-w-4xl text-center sm:mb-12"
    >
      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-[#5f6368] sm:text-xs sm:tracking-[0.3em]">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-[clamp(2.25rem,6.4vw,6.4rem)] font-medium leading-[0.96] text-[#202124] sm:leading-[0.93]">
        {title}
      </h2>
      {description ? (
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#5f6368] sm:mt-6 sm:text-lg">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
