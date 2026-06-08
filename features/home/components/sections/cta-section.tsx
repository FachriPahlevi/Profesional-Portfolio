"use client";

import { motion } from "framer-motion";
import { TbMail, TbBrandLinkedin, TbBrandGithub, TbBrandWhatsapp, TbDownload } from "react-icons/tb";
import { Button } from "@/components/ui/button";
import { site } from "@/constants/site";

export function CtaSection() {
  return (
    <section id="contact" className="scroll-mt-24 relative py-32 overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 bg-accent/5" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] h-[400px] bg-accent/10 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="relative mx-auto max-w-4xl px-6 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6 text-balance">
            Open to Professional Opportunities
          </h2>
          <p className="text-xl text-muted mb-12 max-w-2xl mx-auto">
            Open for full-time, remote, contract, and project-based IT Developer opportunities.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button asChild size="lg" className="rounded-full px-8 shadow-[0_0_20px_rgba(56,189,248,0.3)]">
              <a href={`mailto:${site.email}`}>
                <TbMail className="mr-2 h-5 w-5" /> Email Me
              </a>
            </Button>
            <Button asChild variant="secondary" size="lg" className="rounded-full px-8">
              <a href={site.linkedin} target="_blank" rel="noreferrer">
                <TbBrandLinkedin className="mr-2 h-5 w-5" /> LinkedIn
              </a>
            </Button>
            <Button asChild variant="secondary" size="lg" className="rounded-full px-8">
              <a href={site.github} target="_blank" rel="noreferrer">
                <TbBrandGithub className="mr-2 h-5 w-5" /> GitHub
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-8 border-emerald-500/30 hover:bg-emerald-500/10 hover:text-emerald-500">
              <a href={site.whatsapp} target="_blank" rel="noreferrer">
                <TbBrandWhatsapp className="mr-2 h-5 w-5" /> WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-8 bg-background/30 hover:bg-surface-hover hover:-translate-y-1 transition-all duration-300 text-muted-secondary border-border">
              <a href="/Fachri-CV.pdf" target="_blank" rel="noreferrer">
                <TbDownload className="mr-2 h-5 w-5" /> Download CV
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
