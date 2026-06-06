"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { useTranslation } from "@/i18n/use-translation";
import { freelanceOffers } from "../../data";
import { cardHover, fadeUp, stagger } from "../shared/motion";
import { SectionIntro } from "../shared/section-intro";
import { SkillIcon } from "../shared/skill-icon";

const MotionCard = motion.create(Card);

export function OffersSection() {
  const { t } = useTranslation();

  return (
    <section id="offers" className="ag-section-bg relative z-10 bg-[#fbfaf8] px-4 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-[1440px]">
        <SectionIntro eyebrow={t("offers.eyebrow")} title={t("offers.title")} description={t("offers.description")} />

        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} className="grid gap-3 md:grid-cols-2">
          {freelanceOffers.map((offer, index) => (
            <MotionCard key={offer.title} variants={fadeUp} whileHover={cardHover} className="p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-[#f8fafd] text-[#202124] shadow-[0_12px_30px_rgba(60,64,67,0.08)]">
                  <SkillIcon name={offer.icon} />
                </div>
                <span className="rounded-full border border-black/8 bg-white px-3 py-2 text-xs font-semibold text-[#5f6368]">0{index + 1}</span>
              </div>
              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.24em] text-[#4285f4] sm:mt-10">{offer.market}</p>
              <h3 className="mt-4 text-[clamp(1.8rem,3vw,3.7rem)] font-medium leading-[1] text-[#202124]">{offer.title}</h3>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-[#5f6368]">{offer.description}</p>
              <div className="mt-7 grid gap-4 border-t border-black/8 pt-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5f6368]">{t("offers.bestFor")}</p>
                  <p className="mt-2 text-sm font-medium text-[#202124]">{offer.outcome}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5f6368]">{t("offers.stack")}</p>
                  <p className="mt-2 text-sm font-medium text-[#202124]">{offer.stack}</p>
                </div>
              </div>
            </MotionCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
