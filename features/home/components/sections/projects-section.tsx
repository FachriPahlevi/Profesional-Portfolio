"use client";

import { useMemo } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { TbArrowUpRight } from "react-icons/tb";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useFetchData } from "@/hooks/use-fetch-data";
import { useTranslation } from "@/i18n/use-translation";
import type { PortfolioResponse } from "@/types/portfolio";
import {
  fallbackProjects,
  mapPortfolioProject,
  type ProjectItem,
} from "../../data";
import { cardHover, fadeUp, stagger } from "../shared/motion";
import { SectionIntro } from "../shared/section-intro";

const MotionCard = motion.create(Card);

export function ProjectsSection({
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

  const displayProjects = useMemo<ProjectItem[]>(() => {
    const apiProjects = portfolioData?.featuredProjects?.length
      ? portfolioData.featuredProjects
      : portfolioData?.projects;

    if (!apiProjects?.length) {
      return fallbackProjects;
    }

    return apiProjects.slice(0, 4).map(mapPortfolioProject);
  }, [portfolioData]);

  return (
    <section id="projects" className="ag-section-bg relative z-10 bg-[#fbfaf8] px-4 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-[1440px]">
        <SectionIntro
          eyebrow={t("projects.eyebrow")}
          title={t("projects.title")}
          description={t("projects.description")}
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-3 lg:grid-cols-3"
        >
          {displayProjects.map((item) => (
            <MotionCard
              key={item.title}
              variants={fadeUp}
              whileHover={cardHover}
              className={`min-h-[360px] p-4 sm:min-h-[420px] ${
                item.image ? "lg:col-span-2" : ""
              }`}
            >
              {item.image ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group block overflow-hidden border border-black/8 bg-white"
                  aria-label={`Open ${item.title}`}
                >
                  <div className="relative aspect-[16/10] sm:aspect-[16/9]">
                    <Image
                      src={item.image}
                      alt={`${item.title} website preview`}
                      fill
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.035]"
                    />
                  </div>
                </a>
              ) : null}

              <div className="mt-auto p-2 pt-8">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#4285f4]">
                  {item.type}
                </p>
                <h3 className="mt-4 text-[clamp(1.9rem,3vw,3.2rem)] font-medium leading-[1] text-[#202124]">
                  {item.title}
                </h3>
                <p className="mt-5 max-w-xl text-sm leading-7 text-[#5f6368]">
                  {item.description}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#5f6368]">
                    {item.stack}
                  </p>
                  {item.url ? (
                    <Button asChild variant="link" size="sm">
                      <a href={item.url} target="_blank" rel="noreferrer">
                        {t("projects.live")}
                        <TbArrowUpRight aria-hidden="true" />
                      </a>
                    </Button>
                  ) : null}
                </div>
              </div>
            </MotionCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
