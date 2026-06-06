"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { TbCircleCheck } from "react-icons/tb";
import { Card } from "@/components/ui/card";
import { skills } from "@/constants/site";
import { useFetchData } from "@/hooks/use-fetch-data";
import { useTranslation } from "@/i18n/use-translation";
import type { PortfolioResponse } from "@/types/portfolio";
import { clientPromises } from "../../data";
import { fadeUp, stagger } from "../shared/motion";
import { SectionIntro } from "../shared/section-intro";
import { SkillIcon } from "../shared/skill-icon";

const MotionCard = motion.create(Card);

export function TrustSection({
  initialPortfolio,
}: {
  initialPortfolio?: PortfolioResponse;
}) {
  const { t } = useTranslation();
  const { data: portfolioData } = useFetchData<PortfolioResponse>("/portfolio", {
    cacheKey: "portfolio-home",
    initialData: initialPortfolio,
    revalidateMs: 120_000,
  });

  const flattenedSkills = useMemo(() => {
    if (portfolioData?.skills?.length) {
      return portfolioData.skills.slice(0, 12).map((skill) => ({
        name: skill.name,
        icon: skill.icon ?? "database",
      }));
    }

    return skills.flatMap((group) => group.items).slice(0, 12);
  }, [portfolioData]);

  return (
    <section id="trust" className="ag-section-bg relative z-10 bg-[#fbfaf8] px-4 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <SectionIntro
          eyebrow={t("trust.eyebrow")}
          title={t("trust.title")}
          description={t("trust.description")}
        />

        <MotionCard
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="p-5 sm:p-6"
        >
          <motion.p
            variants={fadeUp}
            className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5f6368]"
          >
            {t("trust.expect")}
          </motion.p>
          <motion.div variants={stagger} className="mt-5 grid gap-3 sm:grid-cols-2">
            {clientPromises.map((promise) => (
              <motion.div
                key={promise}
                variants={fadeUp}
                className="flex items-center gap-3 rounded-full border border-black/8 bg-[#f8fafd] px-4 py-3 text-sm font-medium text-[#202124]"
              >
                <TbCircleCheck aria-hidden="true" className="h-4 w-4 text-[#34a853]" />
                {promise}
              </motion.div>
            ))}
          </motion.div>
          <motion.div variants={stagger} className="mt-6 flex flex-wrap gap-2">
            {flattenedSkills.map((skill) => (
              <motion.span
                key={`${skill.name}-${skill.icon}`}
                variants={fadeUp}
                className="inline-flex items-center gap-2 rounded-full border border-black/8 bg-white px-3 py-2 text-xs text-[#5f6368] shadow-[0_8px_24px_rgba(60,64,67,0.05)]"
              >
                <SkillIcon name={skill.icon} />
                {skill.name}
              </motion.span>
            ))}
          </motion.div>
        </MotionCard>
      </div>
    </section>
  );
}
