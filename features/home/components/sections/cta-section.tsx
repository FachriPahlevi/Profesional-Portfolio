"use client";

import { motion } from "framer-motion";
import { TbArrowUpRight } from "react-icons/tb";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { site } from "@/constants/site";
import { useTranslation } from "@/i18n/use-translation";
import { fadeUp } from "../shared/motion";

const MotionCard = motion.create(Card);

export function CtaSection() {
  const { t } = useTranslation();

  return (
    <section className="ag-section-bg relative z-10 bg-[#fbfaf8] px-4 py-20 sm:px-8 sm:py-24">
      <MotionCard
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-120px" }}
        className="mx-auto max-w-[1440px] p-6 text-center shadow-[0_24px_90px_rgba(60,64,67,0.08)] sm:p-12 lg:p-16"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#4285f4]">{t("cta.eyebrow")}</p>
        <h2 className="mx-auto mt-5 max-w-5xl text-[clamp(2.65rem,8vw,8rem)] font-medium leading-[0.96] text-[#202124] sm:leading-[0.92]">{t("cta.title")}</h2>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild>
            <a href={`mailto:${site.email}`}>
              {t("cta.primary")}
              <TbArrowUpRight aria-hidden="true" />
            </a>
          </Button>
          <Button asChild variant="secondary">
            <a href="#projects">{t("cta.secondary")}</a>
          </Button>
        </div>
        <p className="mt-6 break-all text-sm font-medium text-[#5f6368]">{site.email}</p>
      </MotionCard>
    </section>
  );
}
