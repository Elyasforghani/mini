"use client";

import { useEffect, useState } from "react";
import {
  DAILY_STORIES,
  type DailyStory,
  ELYAS_INFO,
  FOUNDER,
  type GalleryTile,
  NEXT_GALLERY,
  PAST_COLLABORATORS,
  STUDIO_BIO,
  TEAM_MEMBERS,
} from "@/data/about";
import { EmblemMark } from "./BrandMarks";
import { FolioFrame } from "./FolioFrame";

export function AboutView() {
  const [activeGallery, setActiveGallery] = useState<GalleryTile | null>(null);
  const [activeStory, setActiveStory] = useState<DailyStory | null>(null);
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveGallery(null);
        setActiveStory(null);
        setVideoOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <FolioFrame maxWidthClass="max-w-[1200px]">
        <div
          id="about"
          className="w-full h-full overflow-y-auto nx-scroll px-5 md:px-7 py-6 space-y-12"
        >
          {/* Top Split (~63% Left / ~35% Right Sticky Vertical Video Card) */}
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* Left scrollable column sections */}
            <div className="w-full lg:w-[63%] space-y-12">
              {/* 1. About Elyas */}
              <section>
                <h1 className="text-[22px] tracking-[1px] font-semibold mb-4 text-[#4d5854]">
                  About <span className="text-[#e11d2e]">Elyas</span>
                </h1>
                <div className="space-y-3 text-[14px] leading-[22px] text-justify text-[#4d5854]">
                  {STUDIO_BIO.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>

              {/* 2. Founder Bio */}
              <section className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                <div className="bg-black overflow-hidden rounded-[2px]">
                  <img
                    src={FOUNDER.portrait}
                    alt={FOUNDER.name}
                    className="w-full aspect-[3/2] object-cover grayscale hover:grayscale-[50%] hover:scale-[0.98] hover:rounded-[10px] transition-all duration-400"
                  />
                </div>
                <div className="space-y-2">
                  <h2 className="text-[18px] font-semibold text-[#4d5854]">
                    {FOUNDER.name}
                  </h2>
                  <p className="text-[12px] text-[#e11d2e] tracking-[0.5px] font-medium">
                    {FOUNDER.role}
                  </p>
                  <p className="text-[13px] leading-[20px] text-[#4d5854] pt-1">
                    {FOUNDER.bio}
                  </p>
                  <dl className="grid grid-cols-1 gap-1.5 pt-2.5 border-t border-[#4d585422] text-[12px]">
                    {ELYAS_INFO.map((item) => (
                      <div
                        key={item.label}
                        className="flex justify-between gap-3"
                      >
                        <dt className="text-[#8f9592]">{item.label}</dt>
                        <dd className="text-right text-[#4d5854]">
                          {item.label === "Email" ? (
                            <a
                              href={`mailto:${item.value}`}
                              className="hover:text-[#e11d2e] transition-colors"
                            >
                              {item.value}
                            </a>
                          ) : (
                            item.value
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <div className="flex items-center gap-4 pt-2 text-[12px]">
                    {FOUNDER.socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#4d5854] hover:text-[#e11d2e] transition-colors"
                      >
                        {s.label} .
                      </a>
                    ))}
                  </div>
                </div>
              </section>

              {/* 3. Elyas Gallery Bento Grid */}
              <section>
                <h2 className="text-[18px] tracking-[1px] font-semibold mb-3 text-[#4d5854]">
                  Elyas Gallery
                </h2>
                <div className="next-gallery grid grid-cols-2 md:grid-cols-4 auto-rows-[140px] gap-[5px]">
                  {NEXT_GALLERY.map((tile) => (
                    <button
                      key={tile.id}
                      type="button"
                      onClick={() => setActiveGallery(tile)}
                      className={`group relative overflow-hidden rounded-[2px] bg-[#eceeed] text-left ${tile.spanClass}`}
                    >
                      <img
                        src={tile.image}
                        alt={tile.label}
                        className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-500"
                      />
                      <span className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/70 to-transparent text-white text-[12px] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {tile.label}
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              {/* 4. Elyas Daily Stories */}
              <section>
                <h2 className="text-[18px] tracking-[1px] font-semibold mb-3 text-[#4d5854]">
                  Elyas Daily Stories
                </h2>
                <div className="flex items-start gap-5 overflow-x-auto pb-2 nx-scroll">
                  {DAILY_STORIES.map((story) => (
                    <button
                      key={story.id}
                      type="button"
                      onClick={() => setActiveStory(story)}
                      className="group flex flex-col items-center shrink-0 text-center w-[104px]"
                    >
                      <span className="story-ig-ring w-[100px] h-[100px] rounded-full p-[3px] transition-transform duration-300 group-hover:scale-[1.08]">
                        <span className="block w-full h-full rounded-full overflow-hidden border-2 border-white bg-[#eceeed]">
                          <img
                            src={story.image}
                            alt={story.title}
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                          />
                        </span>
                      </span>
                      <span className="mt-2 text-[12px] font-medium text-[#4d5854]">
                        {story.title}
                      </span>
                      <span className="text-[10px] text-[#8f9592]">
                        {story.date}
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              {/* 5. Download CV */}
              <section className="space-y-2.5 pb-2">
                <h2 className="text-[18px] tracking-[1px] font-semibold text-[#4d5854]">
                  Download CV
                </h2>
                <p className="text-[13px] text-[#8f9592]">
                  Explore our portfolio, achievements, and design philosophy in
                  a concise document.
                </p>
                <a
                  href="/nextoffice-cv.html"
                  download="nextoffice-cv.html"
                  className="inline-flex items-center gap-3 px-4 py-2 rounded-[2px] border border-[#4d585433] text-[13px] text-[#4d5854] hover:border-[#4d5854] hover:bg-[#f7f8f7] transition-all"
                >
                  <EmblemMark className="w-4 h-4" />
                  <span>⇣ Download</span>
                </a>
              </section>
            </div>

            {/* Right Sticky Vertical Video Card */}
            <div className="w-full lg:w-[34%] lg:sticky lg:top-0">
              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                className="group relative w-full aspect-[3/4] overflow-hidden rounded-[2px] bg-[#2a2e2c] block"
                aria-label="Play studio film"
              >
                <img
                  src="/images/studio-team-steps.png"
                  alt="Elyas team on studio steps"
                  className="w-full h-full object-cover grayscale group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/25 flex flex-col items-center justify-center p-4">
                  <span className="font-rtl text-white/90 text-[30px] mb-5 tracking-wide drop-shadow-sm">
                    الیاس
                  </span>
                  <span className="w-12 h-12 rounded-full bg-white/80 backdrop-blur-xs flex items-center justify-center text-[#4d5854] group-hover:scale-110 transition-transform duration-300">
                    <svg
                      width="15"
                      height="17"
                      viewBox="0 0 16 18"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M2 1.5L14.5 9L2 16.5V1.5Z" />
                    </svg>
                  </span>
                </div>
              </button>
            </div>
          </div>

          <hr className="nx-rule" />

          {/* Team: A - Z (6-Column Square Grid) */}
          <section>
            <h2 className="text-[18px] tracking-[1px] font-semibold mb-4 text-[#4d5854]">
              Team: A - Z
            </h2>
            <div className="staff grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-[5px]">
              {TEAM_MEMBERS.map((member) => (
                <div
                  key={member.name}
                  className="group relative aspect-square overflow-hidden rounded-[2px] bg-[#7c7c7c]"
                >
                  {member.portrait ? (
                    <img
                      src={member.portrait}
                      alt={member.name}
                      className="w-full h-full object-cover grayscale"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#7c7c7c]">
                      <EmblemMark
                        className="w-10 h-10 opacity-75"
                        color="#4d5854"
                        light
                      />
                    </div>
                  )}
                  {/* Frosted dark-sage hover overlay sliding up */}
                  <div className="absolute inset-x-0 top-full h-full flex flex-col justify-end p-2.5 bg-[#4b565280] backdrop-blur-[3px] text-white transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                    <p className="text-[12px] font-semibold leading-tight">
                      {member.name}
                    </p>
                    <p className="text-[10px] opacity-90">{member.role}</p>
                    <p className="text-[9px] uppercase tracking-[1px] opacity-75 mt-0.5">
                      {member.department}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <hr className="nx-rule" />

          {/* Past Collaborators: A - Z */}
          <section className="pb-4">
            <h2 className="text-[18px] tracking-[1px] font-semibold mb-4 text-[#4d5854]">
              Past Collaborators: A - Z
            </h2>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[12px] text-[#8f9592]">
              {PAST_COLLABORATORS.map((name) => (
                <span
                  key={name}
                  className="hover:text-[#4d5854] transition-colors"
                >
                  {name}
                </span>
              ))}
            </div>
          </section>
        </div>
      </FolioFrame>

      {/* Next Gallery Blurred Modal Viewer */}
      {activeGallery && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <button
            type="button"
            aria-label="Close modal backdrop"
            onClick={() => setActiveGallery(null)}
            className="absolute inset-0 bg-[#0a14287a] backdrop-blur-[3px] border-0"
          />
          <div
            role="dialog"
            aria-modal="true"
            className="relative z-10 w-full max-w-[460px] bg-white rounded-[10px] overflow-hidden shadow-xl"
          >
            <img
              src={activeGallery.image}
              alt={activeGallery.label}
              className="w-full max-h-[65vh] object-cover"
            />
            <div className="p-4 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-[15px] font-semibold text-[#4d5854]">
                  {activeGallery.label}
                </h3>
                <p className="text-[12px] text-[#8f9592]">
                  {activeGallery.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveGallery(null)}
                aria-label="Close modal"
                className="w-8 h-8 flex items-center justify-center text-[22px] text-[#4d5854] hover:opacity-65"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Daily Story Modal Viewer */}
      {activeStory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <button
            type="button"
            aria-label="Close story backdrop"
            onClick={() => setActiveStory(null)}
            className="absolute inset-0 bg-[#080808cc] backdrop-blur-[8px] border-0"
          />
          <div
            role="dialog"
            aria-modal="true"
            className="relative z-10 w-full max-w-[380px] aspect-[3/4] rounded-[10px] overflow-hidden bg-[#1e2321]"
          >
            <img
              src={activeStory.image}
              alt={activeStory.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 top-0 h-1 bg-white/25">
              <div className="h-full w-full bg-white/85" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 via-black/35 to-transparent text-white">
              <p className="text-[11px] uppercase tracking-[1.5px] opacity-80">
                {activeStory.date}
              </p>
              <h3 className="text-[18px] font-semibold mt-0.5">
                {activeStory.title}
              </h3>
              <p className="text-[12px] opacity-90 mt-1">{activeStory.note}</p>
            </div>
            <button
              type="button"
              onClick={() => setActiveStory(null)}
              aria-label="Close story"
              className="absolute top-3 right-3 text-white text-[24px] w-8 h-8 flex items-center justify-center hover:opacity-70"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Studio Video Reel Modal */}
      {videoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <button
            type="button"
            aria-label="Close video backdrop"
            onClick={() => setVideoOpen(false)}
            className="absolute inset-0 bg-[#080808d4] backdrop-blur-[12px] border-0"
          />
          <div
            role="dialog"
            aria-modal="true"
            className="relative z-10 w-full max-w-[700px] aspect-video bg-[#181c1a] rounded-[9px] overflow-hidden flex items-center justify-center text-white p-8"
          >
            <img
              src="/images/studio-team-steps.png"
              alt="Elyas Studio Film"
              className="absolute inset-0 w-full h-full object-cover opacity-35 grayscale"
            />
            <div className="relative z-10 text-center space-y-2">
              <p className="text-[11px] uppercase tracking-[2px] opacity-75">
                Studio Profile Reel
              </p>
              <h3 className="text-[22px] font-rtl">الیاس</h3>
              <p className="text-[13px] opacity-80">
                Two decades of architecture, craft, and collaborative inquiry.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              className="absolute top-3 right-4 z-10 text-white text-[26px] hover:opacity-70"
              aria-label="Close film modal"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </>
  );
}
