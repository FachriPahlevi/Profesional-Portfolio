"use client";

import { motion } from "framer-motion";
import { TbArrowUpRight } from "react-icons/tb";
import { Button } from "@/components/ui/button";
import { site } from "@/constants/site";
import { useTranslation } from "@/i18n/use-translation";
import { skillRiver } from "../../data";
import { fadeUp, stagger } from "../shared/motion";
import { SkillIcon } from "../shared/skill-icon";

export function HeroSection() {
  const { t } = useTranslation();

  return (
    <section id="home" aria-labelledby="hero-title" className="ag-section-bg relative z-10 bg-[#fbfaf8] text-[#202124]">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative mx-auto flex min-h-[720px] max-w-[1800px] flex-col items-center justify-center overflow-hidden px-4 pb-24 pt-28 text-center sm:min-h-[calc(100vh-76px)] sm:px-8 sm:pb-28 lg:pb-32"
      >
        <div className="hero-skill-river" aria-hidden="true">
          {[0, 1, 2].map((row) => (
            <motion.div
              key={row}
              className={`hero-skill-stream hero-skill-stream--${row + 1}`}
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                x: row % 2 === 0 ? ["0%", "-50%"] : ["-50%", "0%"],
              }}
              transition={{
                opacity: { delay: 0.2 + row * 0.12, duration: 0.5 },
                x: {
                  duration: 30 + row * 8,
                  ease: "linear",
                  repeat: Infinity,
                },
              }}
            >
              {skillRiver.map((skill, index) => (
                <motion.span
                  key={`${row}-${skill.name}-${index}`}
                  className="hero-skill-icon"
                  animate={{
                    y: [0, row % 2 === 0 ? -14 : 14, 0],
                    rotate: [0, row % 2 === 0 ? 5 : -5, 0],
                  }}
                  transition={{
                    duration: 4 + (index % 5) * 0.45,
                    delay: (index % 8) * 0.13,
                    ease: "easeInOut",
                    repeat: Infinity,
                  }}
                >
                  <SkillIcon name={skill.icon} />
                  <span>{skill.name}</span>
                </motion.span>
              ))}
            </motion.div>
          ))}
        </div>

        <motion.h1 id="hero-title" variants={fadeUp} className="relative z-10 max-w-6xl text-[clamp(3.35rem,9.2vw,10.5rem)] font-medium leading-[0.94] text-[#202124] sm:leading-[0.9]">
          {t("hero.title")}
        </motion.h1>
        <motion.div variants={fadeUp} className="relative z-10 mt-8 w-full max-w-[760px]">
          <p className="mx-auto max-w-2xl text-base leading-8 text-[#5f6368] sm:text-lg">{t("hero.description")}</p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild>
              <a href="#offers">
                {t("hero.primaryCta")}
                <TbArrowUpRight aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="secondary">
              <a href={`mailto:${site.email}`}>{t("hero.secondaryCta")}</a>
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
