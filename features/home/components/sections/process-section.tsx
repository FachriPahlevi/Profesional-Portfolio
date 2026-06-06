"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { useTranslation } from "@/i18n/use-translation";
import { processSteps } from "../../data";
import { cardHover, fadeUp, stagger } from "../shared/motion";
import { SectionIntro } from "../shared/section-intro";

const MotionCard = motion.create(Card);

export function ProcessSection() {
  const { t } = useTranslation();

  return (
    <section id="process" className="ag-section-bg relative z-10 bg-[#fbfaf8] px-4 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-[1440px]">
        <SectionIntro eyebrow={t("process.eyebrow")} title={t("process.title")} description={t("process.description")} />

        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} className="grid gap-3 md:grid-cols-3">
          {processSteps.map((step) => (
            <MotionCard key={step.label} variants={fadeUp} whileHover={cardHover} className="p-5 sm:p-6">
              <p className="text-sm font-semibold text-[#4285f4]">{step.label}</p>
              <h3 className="mt-12 text-[clamp(1.9rem,3vw,3.4rem)] font-medium leading-[1] text-[#202124] sm:mt-16">{step.title}</h3>
              <p className="mt-5 text-sm leading-7 text-[#5f6368]">{step.text}</p>
            </MotionCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
