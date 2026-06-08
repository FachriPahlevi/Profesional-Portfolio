"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { TbMapPin } from "react-icons/tb";
import {
  SiNextdotjs, SiReact, SiLaravel
} from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { site } from "@/constants/site";
import { useLanguage } from "@/context/language-context";


export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section id="home" className="scroll-mt-24 relative flex min-h-[85vh] flex-col justify-center overflow-hidden">
      {/* Dynamic Background Video */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 z-0 noise-bg opacity-100" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/95 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 lg:px-12 pt-28 pb-16">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-8 items-center">

          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              <span className="section-number">01 — Introduction</span>
              <Badge variant="secondary" className="mb-8 px-3 py-1 backdrop-blur-md bg-surface/80 border border-border text-muted">
                {t.hero.badge}
              </Badge>
            </motion.div>

            <h1 className="display-title text-balance">
              {t.hero.titlePrefix}{' '}
              <span className="gradient-text">{t.hero.titleHighlight}</span>
              {' '}{t.hero.titleSuffix}
            </h1>

            <p className="mt-8 max-w-2xl text-base sm:text-lg leading-[1.7] text-muted text-pretty">
              {t.hero.subtitle}
            </p>

            <motion.div
              className="mt-12 flex flex-wrap items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, type: "spring" }}
            >
              <Button asChild size="lg" className="rounded-full px-8 glow-md hover:glow-lg transition-all duration-300 text-base font-bold">
                <a href="#projects">
                  {t.hero.viewProjects}
                </a>
              </Button>
              <Button asChild variant="secondary" size="lg" className="rounded-full px-8 bg-foreground text-background hover:bg-foreground/90 hover:-translate-y-1 hover:glow-sm transition-all duration-300 font-bold border border-transparent">
                <a href="/Fachri-CV.pdf" target="_blank" rel="noreferrer">
                  {t.nav.downloadCV}
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-8 bg-transparent text-foreground hover:text-accent hover:-translate-y-1 transition-all duration-300 border border-white/10 hover:border-white/20 font-semibold shadow-sm">
                <a href={site.linkedin} target="_blank" rel="noreferrer">
                  {t.hero.connectLinkedIn}
                </a>
              </Button>
            </motion.div>

            <div className="mt-16 flex items-center gap-2 text-sm text-muted">
              <TbMapPin className="h-4 w-4 text-accent" />
              <span>{site.location}</span>
            </div>
          </motion.div>

          {/* Right: Professional Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, type: "spring" }}
            className="relative flex w-full max-w-[450px] lg:max-w-[500px] mx-auto lg:max-w-none items-center justify-center mt-12 lg:mt-0"
          >
            {/* Background Blue Glow */}
            <div className="absolute w-full h-full max-w-[450px] aspect-[4/5] bg-blue-500/20 rounded-3xl blur-[100px] animate-pulse pointer-events-none"></div>

            {/* Portrait Card */}
            <div className="relative w-full max-w-[450px] aspect-[4/5] rounded-3xl glass-panel overflow-hidden border border-border/50 shadow-[0_0_80px_rgba(56,189,248,0.2),0_0_120px_rgba(167,139,250,0.1)] transition-shadow duration-700 group">
              <div className="absolute -inset-[1px] rounded-3xl z-0 opacity-70" style={{ background: 'conic-gradient(from var(--angle, 0deg), #38bdf8, #a78bfa, #38bdf8)', animation: 'rotate-border 4s linear infinite' }} />
              {/* Subtle grid background to provide solid contrast against the no-bg portrait */}
              <div className="absolute inset-0 bg-surface/90 bg-[radial-gradient(var(--color-border)_1px,transparent_1px)] [background-size:16px_16px] z-0" />
              <Image
                src="/images/fachri-foto.png"
                alt="Fachri Portrait"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105 z-10"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none opacity-50" />

              {/* Bottom Overlay Card */}
              <div className="absolute bottom-4 left-4 right-4 z-20 glass-panel p-4 rounded-xl border border-border/50 bg-background/70 backdrop-blur-xl shadow-lg flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-foreground">Fachri</h3>
                  <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 border-emerald-500/20 font-semibold px-2 py-0.5 text-[10px] uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 animate-pulse"></span>
                    Open to Work
                  </Badge>
                </div>
                <p className="text-xs text-muted font-medium">
                  IT Developer • Fullstack Web • Business Systems
                </p>
              </div>
            </div>

            {/* Floating Tech Badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-6 top-1/4 z-30 glass-panel p-3 rounded-2xl shadow-xl border border-border/50 bg-background/80 backdrop-blur-md hidden sm:flex"
            >
              <SiReact size={28} className="text-[#61DAFB]" />
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -right-8 top-1/2 z-30 glass-panel p-3 rounded-2xl shadow-xl border border-border/50 bg-background/80 backdrop-blur-md hidden sm:flex"
            >
              <SiNextdotjs size={28} className="text-white dark:text-white" />
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute left-8 -top-6 z-30 glass-panel p-3 rounded-2xl shadow-xl border border-border/50 bg-background/80 backdrop-blur-md hidden sm:flex"
            >
              <SiLaravel size={28} className="text-[#FF2D20]" />
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
