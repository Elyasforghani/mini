"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { EmblemMark, NextOfficeLogo } from "./BrandMarks";
import { type LocaleCode, useLanguage } from "./LanguageContext";

export function SiteHeader() {
  const { locale, setLocale, labels } = useLanguage();
  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLangOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const chooseLang = (code: LocaleCode) => {
    setLocale(code);
    setLangOpen(false);
    setMenuOpen(false);
  };

  return (
    <>
      <header
        id="header"
        className="fixed top-0 left-0 right-0 z-30 flex items-center justify-center bg-white px-4 py-2.5"
      >
        <Link
          href="/"
          className="inline-flex items-center justify-center transition-opacity duration-300 hover:opacity-80"
          aria-label="Elyas Home"
        >
          <NextOfficeLogo className="w-[155px] md:w-[170px] h-auto" />
        </Link>

        {/* Desktop language toggle */}
        <button
          type="button"
          id="lang"
          aria-label={langOpen ? "Close language switcher" : "Switch language"}
          onClick={() => setLangOpen((prev) => !prev)}
          className="hidden lg:flex items-center justify-center w-[38px] h-[38px] absolute right-5 top-1/2 -translate-y-1/2 text-[#4d5854] hover:text-[#e11d2e] transition-colors"
        >
          {langOpen ? (
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 4L14 14M14 4L4 14"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            </svg>
          ) : (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 5h10M9 3v2m3 0c-.8 4.4-3.1 8-6.8 10.6M6.5 9c1.1 2.1 2.8 4 5.2 5.4M13 19l3.5-9 3.5 9m-5.9-3h4.8"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>

        {/* Mobile hamburger toggle */}
        <button
          type="button"
          id="hamburger"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex lg:hidden flex-col items-center justify-center gap-[6px] w-[38px] h-[38px] absolute right-4 top-1/2 -translate-y-1/2 text-[#4d5854]"
        >
          <span
            className={`block h-[1.5px] w-5 bg-[#4d5854] transition-transform duration-300 ${
              menuOpen ? "translate-y-[3.75px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-[1.5px] w-5 bg-[#4d5854] transition-transform duration-300 ${
              menuOpen ? "-translate-y-[3.75px] -rotate-45" : ""
            }`}
          />
        </button>
      </header>

      {/* Desktop full-screen Language Switcher Overlay */}
      <div
        id="lang-overlay"
        aria-hidden={!langOpen}
        className={`fixed inset-0 z-20 flex flex-col items-center justify-center bg-white transition-all duration-400 ${
          langOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col items-center gap-6 text-[22px]">
          <button
            type="button"
            onClick={() => chooseLang("en")}
            className={`tracking-[3px] transition-all duration-300 ${
              langOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            } ${
              locale === "en"
                ? "text-[#e11d2e] border-x border-[#e11d2e] px-4"
                : "text-[#4d5854] hover:tracking-[1px]"
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => chooseLang("fa")}
            style={{ transitionDelay: langOpen ? "60ms" : "0ms" }}
            className={`font-rtl text-[22px] transition-all duration-300 ${
              langOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            } ${
              locale === "fa"
                ? "text-[#e11d2e] border-x border-[#e11d2e] px-4"
                : "text-[#4d5854] hover:opacity-70"
            }`}
          >
            فارسی
          </button>
          <button
            type="button"
            onClick={() => chooseLang("ar")}
            style={{ transitionDelay: langOpen ? "120ms" : "0ms" }}
            className={`font-rtl text-[22px] transition-all duration-300 ${
              langOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            } ${
              locale === "ar"
                ? "text-[#e11d2e] border-x border-[#e11d2e] px-4"
                : "text-[#4d5854] hover:opacity-70"
            }`}
          >
            العربية
          </button>
        </nav>
      </div>

      {/* Mobile Frosted Menu Overlay */}
      <div
        id="menu-overlay"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-20 flex lg:hidden flex-col items-center justify-center bg-[#ffffffd4] backdrop-blur-[4px] transition-all duration-350 ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <EmblemMark className="w-11 h-11 mb-8" />
        <nav className="flex flex-col items-center gap-4 text-[22px] tracking-[2px]">
          {[
            { href: "/", label: labels.home },
            { href: "/about", label: `${labels.about} us` },
            { href: "/projects", label: labels.projects },
            { href: "/news", label: labels.news },
            { href: "/contact", label: labels.contact },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-[#4d5854] hover:text-[#e11d2e] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-8 flex items-center gap-5 text-[13px] text-[#8f9592]">
          <button
            type="button"
            onClick={() => chooseLang("en")}
            className={locale === "en" ? "text-[#4d5854] font-semibold" : ""}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => chooseLang("fa")}
            className={`font-rtl ${
              locale === "fa" ? "text-[#4d5854] font-semibold" : ""
            }`}
          >
            فارسی
          </button>
          <button
            type="button"
            onClick={() => chooseLang("ar")}
            className={`font-rtl ${
              locale === "ar" ? "text-[#4d5854] font-semibold" : ""
            }`}
          >
            العربية
          </button>
        </div>
      </div>
    </>
  );
}
