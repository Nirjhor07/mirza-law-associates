"use client";

import { useEffect, useRef } from "react";
import LanguageSwitcher from "./LanguageSwitcher";

/**
 * Progressive-enhancement mobile navigation menu.
 * Built on native `<details>`/`<summary>` so it remains keyboard- and pointer-operable
 * even when JavaScript is disabled, and closes cleanly on Escape or link click.
 */
export default function MobileMenu({ locale, nav }) {
  const detailsRef = useRef(null);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape" && detailsRef.current?.open) {
        detailsRef.current.open = false;
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  function closeMenu() {
    if (detailsRef.current) {
      detailsRef.current.open = false;
    }
  }

  return (
    <details ref={detailsRef} className="relative lg:hidden">
      <summary
        aria-label={nav.menuOpenLabel}
        className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-md border border-[#E2E6ED] bg-white text-[#112442] hover:bg-[#F5F6F8]"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 stroke-current"
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </summary>

      <div className="absolute right-0 top-13 z-50 w-72 rounded-lg border border-[#E2E6ED] bg-white p-4 shadow-lg">
        <div className="mb-3 flex items-center justify-between border-b border-[#E2E6ED] pb-3">
          <LanguageSwitcher locale={locale} labels={nav} />
          <button
            type="button"
            onClick={closeMenu}
            aria-label={nav.menuCloseLabel}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[#526075] hover:bg-[#F5F6F8] hover:text-[#112442]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5 stroke-current"
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <nav aria-label={nav.label} className="flex flex-col gap-1">
          {nav.items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={closeMenu}
              className="flex min-h-[44px] items-center rounded-md px-3 py-2 text-base font-medium text-[#112442] hover:bg-[#F5F6F8]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={closeMenu}
            className="mt-2 flex min-h-[44px] items-center justify-center rounded-md bg-[#112442] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#1A3560]"
          >
            {nav.cta}
          </a>
        </nav>
      </div>
    </details>
  );
}
