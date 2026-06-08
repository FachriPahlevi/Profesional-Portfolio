"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { TbMenu, TbX, TbSun, TbMoon, TbLanguage } from "react-icons/tb";
import { Button } from "@/components/ui/button";
import { site, navigationItems } from "@/constants/site";
import { useLanguage } from "@/context/language-context";
import { cn } from "@/lib/utils";

export function PublicNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const { locale, setLocale, t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center py-6 px-4 pointer-events-none"
    >
      <div 
        className={cn(
          "pointer-events-auto flex items-center justify-between rounded-full px-5 py-3 transition-all duration-500",
          isScrolled 
            ? "w-full max-w-[800px] bg-background/80 backdrop-blur-xl border border-border/50 shadow-lg shadow-background/20" 
            : "w-full max-w-[1440px] bg-transparent border border-transparent"
        )}
      >
        <Link href="/" className="flex items-center gap-2 group" aria-label={`${site.brand} home`}>
          <span className="text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-accent">
            {site.brand}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navigationItems.map((item) => {
            const label = t.nav[item.label.toLowerCase() as keyof typeof t.nav] || item.label;
            return (
              <Button
                key={item.href}
                asChild
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-foreground rounded-full px-4 transition-colors"
              >
                <a href={item.href}>{label}</a>
              </Button>
            );
          })}
        </nav>

        {/* Right CTA & Toggles */}
        <div className="hidden md:flex items-center gap-2">
          {mounted && (
            <>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full text-muted hover:text-foreground"
                onClick={() => setLocale(locale === "en" ? "id" : "en")}
                title="Toggle Language"
              >
                <span className="text-xs font-bold">{locale.toUpperCase()}</span>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full text-muted hover:text-foreground"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                title="Toggle Theme"
              >
                {theme === "dark" ? <TbSun size={20} /> : <TbMoon size={20} />}
              </Button>
            </>
          )}
          <Button asChild size="sm" className="rounded-full shadow-[0_0_15px_rgba(56,189,248,0.2)] hover:shadow-[0_0_25px_rgba(56,189,248,0.4)] transition-shadow ml-2">
            <a href="/Fachri-CV.pdf" target="_blank" rel="noreferrer">{t.nav.downloadCV}</a>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden rounded-full"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <TbX size={20} /> : <TbMenu size={20} />}
        </Button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
            className="absolute top-24 inset-x-4 pointer-events-auto rounded-3xl border border-border/50 bg-background/90 p-6 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col gap-2">
              {navigationItems.map((item) => {
                const label = t.nav[item.label.toLowerCase() as keyof typeof t.nav] || item.label;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className="rounded-xl px-4 py-3 text-lg font-medium text-muted hover:bg-surface hover:text-foreground transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {label}
                  </a>
                );
              })}
              <div className="mt-4 pt-4 border-t border-border/50 flex flex-col gap-3">
                <div className="flex items-center justify-between px-2">
                  <span className="text-muted font-medium">Theme</span>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full"
                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  >
                    {theme === "dark" ? <TbSun size={18} className="mr-2" /> : <TbMoon size={18} className="mr-2" />}
                    {theme === "dark" ? "Light" : "Dark"}
                  </Button>
                </div>
                <div className="flex items-center justify-between px-2">
                  <span className="text-muted font-medium">Language</span>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full"
                    onClick={() => setLocale(locale === "en" ? "id" : "en")}
                  >
                    <TbLanguage size={18} className="mr-2" />
                    {locale.toUpperCase()}
                  </Button>
                </div>
                <Button asChild size="lg" className="w-full rounded-xl mt-2">
                  <a href="/Fachri-CV.pdf" target="_blank" rel="noreferrer">{t.nav.downloadCV}</a>
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
