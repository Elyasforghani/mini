"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { NEWS_CATEGORIES, NEWS_ITEMS, type NewsCategory } from "@/data/news";
import { FolioFrame } from "./FolioFrame";

export function NewsExplorer() {
  const [active, setActive] = useState<"Recents" | NewsCategory>("Recents");

  const filtered = useMemo(() => {
    if (active === "Recents") return NEWS_ITEMS;
    return NEWS_ITEMS.filter((item) => item.category === active);
  }, [active]);

  const aspectClass = (aspect: "square" | "portrait" | "landscape") => {
    if (aspect === "portrait") return "aspect-[4/5]";
    if (aspect === "landscape") return "aspect-[4/3]";
    return "aspect-square";
  };

  return (
    <FolioFrame maxWidthClass="max-w-[780px]">
      <div className="w-full h-full flex flex-col px-4 py-3">
        {/* Top Filter Bar */}
        <div className="flex items-center flex-wrap gap-1.5 pb-3 border-b border-[#4d585422] shrink-0">
          {(["Recents", ...NEWS_CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`text-[12px] px-[7px] py-[2px] rounded-[2px] transition-colors duration-200 ${
                active === cat
                  ? "bg-[#e11d2e] text-white"
                  : "text-[#4d5854] hover:bg-[#e11d2e] hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 3-Column Masonry Grid */}
        <div
          id="news-list"
          className="flex-1 overflow-y-auto nx-scroll pt-3 pr-1"
        >
          <div className="columns-1 sm:columns-2 md:columns-3 gap-2 space-y-2">
            {filtered.map((item) => (
              <Link
                key={item.slug}
                href={`/news/${item.slug}`}
                className="group relative block break-inside-avoid overflow-hidden rounded-[2px] bg-[#eceeed] transition-transform duration-300 hover:scale-[0.96]"
              >
                <div className={`w-full ${aspectClass(item.aspect)}`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2.5">
                  <span className="text-[10px] uppercase tracking-[1px] text-white/75 mb-0.5">
                    {item.category}
                  </span>
                  <h2 className="text-[12px] leading-[16px] text-white font-medium">
                    {item.title}
                  </h2>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </FolioFrame>
  );
}
