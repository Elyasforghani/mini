"use client";

import Link from "next/link";
import { useState } from "react";
import { NEWS_ITEMS } from "@/data/news";
import { PROJECTS } from "@/data/projects";
import { TaperedDivider } from "./BrandMarks";
import { FolioFrame } from "./FolioFrame";
import { useLanguage } from "./LanguageContext";

type ColumnKey = "projects" | "about" | "news" | "contact";

export function HomeFolio() {
  const { labels, isRtl } = useLanguage();
  const [hovered, setHovered] = useState<ColumnKey | null>(null);

  const marqueeProjects = [
    ...PROJECTS.slice(0, 6).map((p) => ({ ...p, _mkey: `a-${p.slug}` })),
    ...PROJECTS.slice(0, 6).map((p) => ({ ...p, _mkey: `b-${p.slug}` })),
  ];
  const marqueeNews = [
    ...NEWS_ITEMS.slice(0, 6).map((n) => ({ ...n, _mkey: `a-${n.slug}` })),
    ...NEWS_ITEMS.slice(0, 6).map((n) => ({ ...n, _mkey: `b-${n.slug}` })),
  ];

  const getWidthClass = (key: ColumnKey) => {
    if (!hovered) return "md:w-1/4";
    return hovered === key ? "md:w-[64%]" : "md:w-[12%]";
  };

  return (
    <FolioFrame maxWidthClass="max-w-[1200px]" showPreloader>
      <nav
        id="home"
        aria-label="Studio sections"
        onMouseLeave={() => setHovered(null)}
        className="w-full h-full flex items-stretch"
      >
        {/* Column 1: Projects */}
        <div
          className={`nx-home-col relative w-1/4 ${getWidthClass(
            "projects",
          )} h-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden group`}
        >
          <Link
            href="/projects"
            onMouseEnter={() => setHovered("projects")}
            onFocus={() => setHovered("projects")}
            className="block w-full h-full relative"
          >
            {/* Vertical Marquee revealed on desktop hover */}
            <div
              className={`hidden md:block absolute inset-x-3 top-0 bottom-10 overflow-hidden nx-marquee-mask transition-opacity duration-500 ${
                hovered === "projects" ? "opacity-100" : "opacity-0"
              }`}
            >
              <div className="nx-marquee-track grid grid-cols-2 gap-2.5 py-4">
                {marqueeProjects.map((project) => (
                  <div
                    key={project._mkey}
                    className="relative aspect-square overflow-hidden rounded-[2px] bg-[#f4f5f4]"
                  >
                    <img
                      src={project.primaryImage}
                      alt={project.title}
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-400"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
                      <span className="text-white text-[11px] leading-tight block truncate">
                        {project.title}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Label glides down on hover */}
            <div
              className={`absolute inset-x-0 text-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] px-2 ${
                hovered === "projects" ? "bottom-[10px]" : "bottom-[48%]"
              }`}
            >
              <span
                className={`block text-[12px] sm:text-[14px] md:text-[16px] whitespace-nowrap transition-all duration-300 ${
                  isRtl
                    ? "font-rtl tracking-normal"
                    : "tracking-[1px] sm:tracking-[2px]"
                } ${
                  hovered === "projects"
                    ? "text-[#e11d2e]"
                    : hovered
                      ? "text-[#4d5854] opacity-45 md:text-[13px]"
                      : "text-[#4d5854] opacity-100"
                }`}
              >
                <span className="md:hidden">{labels.projects}</span>
                <span className="hidden md:inline">
                  {hovered === "projects"
                    ? labels.clickProjects
                    : labels.projects}
                </span>
              </span>
            </div>
          </Link>
        </div>

        <TaperedDivider className="h-full" />

        {/* Column 2: About */}
        <div
          className={`nx-home-col relative w-1/4 ${getWidthClass(
            "about",
          )} h-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden`}
        >
          <Link
            href="/about"
            onMouseEnter={() => setHovered("about")}
            onFocus={() => setHovered("about")}
            className="block w-full h-full relative"
          >
            <div
              className={`hidden md:flex absolute inset-0 pb-10 px-6 items-center justify-center gap-6 transition-all duration-500 ${
                hovered === "about"
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3 pointer-events-none"
              }`}
            >
              <div className="w-[210px] aspect-[3/4] overflow-hidden rounded-[2px] bg-[#eceeed] shrink-0">
                <img
                  src="/images/studio-team-steps.png"
                  alt="Elyas studio team"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="w-[220px] shrink-0 text-[13px] leading-[20px] text-[#4d5854]">
                <p className="text-[15px] font-semibold tracking-[1px] mb-2">
                  Elyas Studio
                </p>
                <p className="text-[#8f9592]">
                  An architectural practice founded in 2004, exploring climatic
                  adaptability, kinetic envelopes, and quiet spatial clarity
                  across contemporary buildings.
                </p>
              </div>
            </div>

            <div
              className={`absolute inset-x-0 text-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] px-2 ${
                hovered === "about" ? "bottom-[10px]" : "bottom-[48%]"
              }`}
            >
              <span
                className={`block text-[12px] sm:text-[14px] md:text-[16px] whitespace-nowrap transition-all duration-300 ${
                  isRtl
                    ? "font-rtl tracking-normal"
                    : "tracking-[1px] sm:tracking-[2px]"
                } ${
                  hovered === "about"
                    ? "text-[#e11d2e]"
                    : hovered
                      ? "text-[#4d5854] opacity-45 md:text-[13px]"
                      : "text-[#4d5854] opacity-100"
                }`}
              >
                <span className="md:hidden">{labels.about}</span>
                <span className="hidden md:inline">
                  {hovered === "about" ? labels.clickAbout : labels.about}
                </span>
              </span>
            </div>
          </Link>
        </div>

        <TaperedDivider className="h-full" />

        {/* Column 3: News */}
        <div
          className={`nx-home-col relative w-1/4 ${getWidthClass(
            "news",
          )} h-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden`}
        >
          <Link
            href="/news"
            onMouseEnter={() => setHovered("news")}
            onFocus={() => setHovered("news")}
            className="block w-full h-full relative"
          >
            <div
              className={`hidden md:block absolute inset-x-4 top-0 bottom-10 overflow-hidden nx-marquee-mask transition-opacity duration-500 ${
                hovered === "news" ? "opacity-100" : "opacity-0"
              }`}
            >
              <div className="nx-marquee-track grid grid-cols-2 gap-2.5 py-4">
                {marqueeNews.map((item) => (
                  <div
                    key={item._mkey}
                    className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-[#f4f5f4]"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-400"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/75 to-transparent">
                      <span className="text-white text-[10px] leading-tight line-clamp-2 block">
                        {item.title}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              className={`absolute inset-x-0 text-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] px-2 ${
                hovered === "news" ? "bottom-[10px]" : "bottom-[48%]"
              }`}
            >
              <span
                className={`block text-[12px] sm:text-[14px] md:text-[16px] whitespace-nowrap transition-all duration-300 ${
                  isRtl
                    ? "font-rtl tracking-normal"
                    : "tracking-[1px] sm:tracking-[2px]"
                } ${
                  hovered === "news"
                    ? "text-[#e11d2e]"
                    : hovered
                      ? "text-[#4d5854] opacity-45 md:text-[13px]"
                      : "text-[#4d5854] opacity-100"
                }`}
              >
                <span className="md:hidden">{labels.news}</span>
                <span className="hidden md:inline">
                  {hovered === "news" ? labels.clickNews : labels.news}
                </span>
              </span>
            </div>
          </Link>
        </div>

        <TaperedDivider className="h-full" />

        {/* Column 4: Contact (Clean minimalist negative space) */}
        <div
          className={`nx-home-col relative w-1/4 ${getWidthClass(
            "contact",
          )} h-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden`}
        >
          <Link
            href="/contact"
            onMouseEnter={() => setHovered("contact")}
            onFocus={() => setHovered("contact")}
            className="block w-full h-full relative"
          >
            <div className="absolute inset-x-0 bottom-[48%] text-center px-2">
              <span
                className={`block text-[12px] sm:text-[14px] md:text-[16px] whitespace-nowrap transition-all duration-300 ${
                  isRtl
                    ? "font-rtl tracking-normal"
                    : "tracking-[1px] sm:tracking-[2px]"
                } ${
                  hovered === "contact"
                    ? "text-[#e11d2e]"
                    : hovered
                      ? "text-[#4d5854] opacity-45 md:text-[13px]"
                      : "text-[#4d5854] opacity-100"
                }`}
              >
                {labels.contact}
              </span>
            </div>
          </Link>
        </div>
      </nav>
    </FolioFrame>
  );
}
