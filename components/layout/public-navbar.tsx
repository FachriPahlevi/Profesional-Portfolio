"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { site } from "@/constants/site";
import { useTranslation } from "@/i18n/use-translation";

const navItems = [
  { labelKey: "nav.home", href: "#" },
  { labelKey: "nav.offers", href: "#offers" },
  { labelKey: "nav.work", href: "#projects" },
  { labelKey: "nav.process", href: "#process" },
] as const;

export function PublicNavbar() {
  const { locale, theme, t, toggleLocale, toggleTheme } = useTranslation();

  return (
    <header className="sticky top-0 z-30 px-4 pt-4 sm:px-6 lg:px-8">
      <nav
        aria-label="Primary"
        className="mx-auto grid max-w-[1440px] grid-cols-[1fr_auto] items-center gap-3 rounded-full border border-black/8 bg-white/78 px-3 py-2 shadow-[0_18px_60px_rgba(60,64,67,0.1)] backdrop-blur-xl md:grid-cols-[1fr_auto_1fr]"
      >
        <Link href="/" aria-label={`${site.brand} home`} className="inline-flex min-w-0 items-center gap-3 text-[#202124]">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,#4285f4,#34a853,#fbbc04)] text-sm font-black text-white shadow-[0_10px_30px_rgba(66,133,244,0.18)]">
            F
          </span>
          <span className="hidden truncate text-sm font-semibold text-[#202124] sm:inline">Fachri.dev</span>
        </Link>

        <div className="hidden items-center gap-1 rounded-full border border-black/6 bg-[#f8fafd] p-1 md:flex">
          {navItems.map((item) => (
            <Button key={item.href} asChild variant="ghost" size="nav">
              <a href={item.href}>{t(item.labelKey)}</a>
            </Button>
          ))}
        </div>

        <div className="flex justify-end gap-2">
          <Button type="button" onClick={toggleTheme} variant="icon" size="icon" aria-label={t("nav.theme")}>
            {theme === "dark" ? "D" : "L"}
          </Button>
          <Button type="button" onClick={toggleLocale} variant="icon" size="icon" className="uppercase" aria-label={t("nav.language")}>
            {locale}
          </Button>
          <Button asChild className="hidden sm:inline-flex">
            <a href={`mailto:${site.email}`}>{t("nav.hire")}</a>
          </Button>
        </div>
      </nav>
    </header>
  );
}
