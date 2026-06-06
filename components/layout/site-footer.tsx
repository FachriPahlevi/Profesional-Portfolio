"use client";

import { site } from "@/constants/site";
import { useTranslation } from "@/i18n/use-translation";

export function SiteFooter() {
  const { t } = useTranslation();

  return (
    <footer className="relative z-10 bg-[#fbfaf8] px-4 pb-8 pt-14 sm:px-8">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 border-t border-black/8 pt-8 text-sm text-[#5f6368] sm:flex-row sm:items-center sm:justify-between">
        <p className="font-semibold text-[#202124]">{site.brand}</p>
        <p>{t("footer.tagline")}</p>
      </div>
    </footer>
  );
}
