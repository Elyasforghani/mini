"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "./LanguageContext";

export function SiteFooter() {
  const pathname = usePathname();
  const { labels, isRtl } = useLanguage();

  if (pathname === "/") {
    return null;
  }

  const navItems = [
    { href: "/", label: labels.home, active: false },
    {
      href: "/about",
      label: labels.about,
      active: pathname.startsWith("/about"),
    },
    {
      href: "/projects",
      label: labels.projects,
      active: pathname.startsWith("/projects"),
    },
    {
      href: "/news",
      label: labels.news,
      active: pathname.startsWith("/news"),
    },
    {
      href: "/contact",
      label: labels.contact,
      active: pathname.startsWith("/contact"),
    },
  ];

  return (
    <footer
      id="footer"
      className="w-full flex justify-center py-5 px-2 sm:px-4 bg-white"
    >
      <nav
        aria-label="Primary sections"
        className="w-full max-w-[540px] flex items-center justify-between gap-1"
      >
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex-1 text-center text-[11px] sm:text-[13px] md:text-[15px] py-0.5 transition-all duration-300 border-x whitespace-nowrap ${
              isRtl
                ? "font-rtl tracking-normal"
                : "tracking-[1px] sm:tracking-[3px] md:tracking-[5px] md:hover:tracking-[1px]"
            } ${
              item.active
                ? "border-[#e11d2e] text-[#e11d2e]"
                : "border-white text-[#4d5854] hover:border-[#e11d2e33] hover:text-[#e11d2e]"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
