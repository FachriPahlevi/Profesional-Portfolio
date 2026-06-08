"use client";

import { motion } from "framer-motion";
import { 
  TbDeviceDesktopAnalytics, TbBuilding, TbLayoutDashboard, 
  TbCalendarCheck, TbServer, TbPlug, TbRocket 
} from "react-icons/tb";
import { SectionTag } from "@/components/ui/section-tag";
import { getServices } from "@/data/services";
import { useLanguage } from "@/context/language-context";

// Map string icon names to React Icons
const iconMap: Record<string, React.ReactNode> = {
  "monitor": <TbDeviceDesktopAnalytics size={28} />,
  "building": <TbBuilding size={28} />,
  "layout-dashboard": <TbLayoutDashboard size={28} />,
  "calendar-check": <TbCalendarCheck size={28} />,
  "server": <TbServer size={28} />,
  "plug": <TbPlug size={28} />,
  "rocket": <TbRocket size={28} />,
};

export function ServicesSection() {
  const { t } = useLanguage();
  const services = getServices(t);

  return (
    <section id="services" className="scroll-mt-24 py-16 border-y border-border/50">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="flex flex-col items-start max-w-3xl">
          <span className="section-number">02 — Expertise</span>
          <SectionTag className="mb-6">{t.expertise.tag}</SectionTag>
          <h2 className="section-title">{t.expertise.title}</h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07, duration: 0.5 }}
              className="group relative flex flex-col p-6 glass-panel card-hover"
            >
              <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10 text-accent mb-6 border border-accent/20 group-hover:scale-110 transition-transform duration-300">
                {iconMap[service.icon]}
              </div>
              <h3 className="relative z-10 card-title mb-3">
                {service.title}
              </h3>
              <p className="relative z-10 card-desc">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
