"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { SITE_CONFIG } from "@/content/site";

/**
 * Bilingual language switcher (`English | বাংলা`).
 * Works as plain static anchor links without JavaScript and preserves
 * the current section hash (e.g. `#practice-areas`) when JavaScript is active.
 */
export default function LanguageSwitcher({ locale, labels }) {
  const router = useRouter();

  const handleSwitch = useCallback(
    (event, targetPath) => {
      if (typeof window === "undefined") return;
      const hash = window.location.hash;
      if (hash) {
        event.preventDefault();
        router.push(`${targetPath}${hash}`);
      }
    },
    [router]
  );

  const isEn = locale === "en";

  return (
    <nav
      aria-label={labels.languageSwitcherLabel}
      className="inline-flex items-center rounded-md border border-[#E2E6ED] bg-[#F5F6F8] p-0.5 text-sm"
    >
      <a
        href={SITE_CONFIG.routes.en}
        onClick={(e) => handleSwitch(e, SITE_CONFIG.routes.en)}
        aria-current={isEn ? "page" : undefined}
        lang="en"
        className={`inline-flex min-h-[36px] min-w-[44px] items-center justify-center rounded px-3 py-1 font-medium transition-colors ${
          isEn
            ? "bg-[#112442] text-white shadow-xs"
            : "text-[#112442] hover:bg-white"
        }`}
      >
        {labels.englishLabel}
      </a>
      <a
        href={SITE_CONFIG.routes.bn}
        onClick={(e) => handleSwitch(e, SITE_CONFIG.routes.bn)}
        aria-current={!isEn ? "page" : undefined}
        lang="bn"
        className={`inline-flex min-h-[36px] min-w-[44px] items-center justify-center rounded px-3 py-1 font-medium transition-colors ${
          !isEn
            ? "bg-[#112442] text-white shadow-xs"
            : "text-[#112442] hover:bg-white"
        }`}
      >
        {labels.banglaLabel}
      </a>
    </nav>
  );
}
