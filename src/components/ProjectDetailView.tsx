"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { ProjectItem } from "@/data/projects";
import { TaperedDivider } from "./BrandMarks";
import { FolioFrame } from "./FolioFrame";

export function ProjectDetailView({ project }: { project: ProjectItem }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [videoOpen, setVideoOpen] = useState(false);

  const images = project.gallery;

  const closeAll = useCallback(() => {
    setLightboxIndex(null);
    setVideoOpen(false);
  }, []);

  const prevImage = useCallback(() => {
    setLightboxIndex((curr) =>
      curr === null ? null : (curr - 1 + images.length) % images.length,
    );
  }, [images.length]);

  const nextImage = useCallback(() => {
    setLightboxIndex((curr) =>
      curr === null ? null : (curr + 1) % images.length,
    );
  }, [images.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAll();
      if (lightboxIndex !== null) {
        if (e.key === "ArrowLeft") prevImage();
        if (e.key === "ArrowRight") nextImage();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeAll, lightboxIndex, nextImage, prevImage]);

  return (
    <>
      <FolioFrame maxWidthClass="max-w-[1200px]">
        <div className="w-full h-full flex flex-col lg:flex-row overflow-y-auto lg:overflow-hidden nx-scroll">
          {/* Left Column (#project-brief) */}
          <aside
            id="project-brief"
            className="w-full lg:w-[270px] shrink-0 h-auto lg:h-full flex flex-col justify-between px-4 py-4 overflow-visible lg:overflow-y-auto nx-scroll"
          >
            <div>
              <h1 className="text-[22px] leading-[28px] text-[#4d5854] font-semibold mb-4">
                {project.title}
              </h1>

              <dl className="space-y-2 text-[12px]">
                {[
                  { label: "Type", value: project.type },
                  { label: "Status", value: project.status },
                  { label: "Scale", value: project.scale },
                  { label: "Year", value: project.year },
                  { label: "Location", value: project.location },
                  { label: "Area", value: project.area },
                ].map((row) => (
                  <div key={row.label} className="flex justify-between gap-3">
                    <dt className="text-[#8f9592]">{row.label}</dt>
                    <dd className="text-right text-[#4d5854]">{row.value}</dd>
                  </div>
                ))}
              </dl>

              {project.awards.length > 0 && (
                <>
                  <hr className="nx-rule my-4" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[1.5px] text-[#8f9592] mb-1.5">
                      Awards
                    </p>
                    <ul className="space-y-1 text-[12px] leading-[17px]">
                      {project.awards.map((award) => (
                        <li key={award}>{award}</li>
                      ))}
                    </ul>
                  </div>
                </>
              )}

              <hr className="nx-rule my-4" />
              <div className="space-y-1.5 text-[12px]">
                <p className="text-[10px] uppercase tracking-[1.5px] text-[#8f9592] mb-1">
                  Credits
                </p>
                {project.credits.map((c) => (
                  <div key={c.role} className="flex justify-between gap-3">
                    <span className="text-[#8f9592]">{c.role}</span>
                    <span className="text-right">{c.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 lg:sticky lg:bottom-0 bg-white">
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-[12px] text-[#4d5854] hover:text-[#e11d2e] transition-colors"
              >
                <span aria-hidden="true">←</span> Back to projects
              </Link>
            </div>
          </aside>

          <TaperedDivider className="hidden lg:block h-full" />

          {/* Center Column: Hero Photo + Editorial Description */}
          <article className="flex-1 min-w-0 lg:h-full lg:overflow-y-auto nx-scroll px-4 lg:px-6 py-4">
            <div className="w-full aspect-[16/10] overflow-hidden rounded-[2px] bg-[#eceeed] mb-5">
              <img
                src={project.heroImage}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-3.5 text-[14px] leading-[22px] text-justify text-[#4d5854]">
              {project.description.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </article>

          {/* Right Column: Video Poster + 3-col Grayscale Gallery Grid */}
          <div className="block w-full lg:w-[275px] shrink-0 lg:h-full lg:overflow-y-auto nx-scroll px-4 lg:pr-4 lg:pl-1 py-4">
            {/* Square Video Card */}
            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              className="group relative w-full aspect-square overflow-hidden rounded-[2px] bg-[#1e2321] mb-2 block"
              aria-label={`Play ${project.videoLabel}`}
            >
              <img
                src={project.secondaryImage}
                alt={project.videoLabel}
                className="w-full h-full object-cover opacity-85 group-hover:scale-[1.03] transition-transform duration-500"
              />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-12 h-12 rounded-full bg-white/75 backdrop-blur-xs flex items-center justify-center text-[#4d5854] group-hover:scale-110 transition-transform duration-300">
                  <svg
                    width="16"
                    height="18"
                    viewBox="0 0 16 18"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M2 1.5L14.5 9L2 16.5V1.5Z" />
                  </svg>
                </span>
              </span>
              <span className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/65 to-transparent text-white text-[11px] text-left">
                {project.videoLabel}
              </span>
            </button>

            {/* 3-Column Square Thumbnail Grid */}
            <div className="grid grid-cols-3 gap-[4px]">
              {images.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="aspect-square overflow-hidden rounded-[2px] bg-[#eceeed] block"
                >
                  <img
                    src={src}
                    alt={`${project.title} gallery ${idx + 1}`}
                    className="w-full h-full object-cover grayscale hover:grayscale-0 hover:scale-[1.04] transition-all duration-350"
                  />
                </button>
              ))}
              <button
                type="button"
                onClick={() => setLightboxIndex(0)}
                className="aspect-square rounded-[2px] bg-[#4d5854] text-white text-[10px] leading-[13px] flex flex-col items-center justify-center hover:bg-[#e11d2e] transition-colors"
              >
                <span>Open</span>
                <span className="opacity-75">· Gallery</span>
              </button>
            </div>
          </div>
        </div>
      </FolioFrame>

      {/* Full-Screen Dark Blurred Lightbox (#gallery-overlay) */}
      {lightboxIndex !== null && (
        <div
          id="gallery-overlay"
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#080808d4] backdrop-blur-[16px] p-5 md:p-8"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between text-white text-[13px] tracking-[2px]">
            <span>
              {lightboxIndex + 1} / {images.length}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close gallery"
              className="w-10 h-10 flex items-center justify-center text-white text-[26px] hover:opacity-70 transition-opacity"
            >
              ×
            </button>
          </div>

          {/* Main Image with Arrows */}
          <div className="relative flex-1 min-h-0 flex items-center justify-center my-4">
            <button
              type="button"
              onClick={prevImage}
              aria-label="Previous image"
              className="absolute left-2 md:left-6 z-10 w-10 h-10 rounded-full text-white text-[24px] flex items-center justify-center mix-blend-difference hover:opacity-70 transition-opacity"
            >
              ←
            </button>
            <img
              src={images[lightboxIndex]}
              alt={`${project.title} full view ${lightboxIndex + 1}`}
              className="max-h-full max-w-full object-contain rounded-[2px]"
            />
            <button
              type="button"
              onClick={nextImage}
              aria-label="Next image"
              className="absolute right-2 md:right-6 z-10 w-10 h-10 rounded-full text-white text-[24px] flex items-center justify-center mix-blend-difference hover:opacity-70 transition-opacity"
            >
              →
            </button>
          </div>

          {/* Bottom Thumbnail Strip */}
          <div className="flex items-center justify-center gap-2 overflow-x-auto pb-1">
            {images.map((src, idx) => (
              <button
                key={`thumb-${src}`}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`w-[58px] h-[58px] shrink-0 overflow-hidden rounded-[2px] border transition-all ${
                  idx === lightboxIndex
                    ? "border-white opacity-100"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <img
                  src={src}
                  alt={`Thumbnail ${idx + 1}`}
                  className={`w-full h-full object-cover transition-all ${
                    idx === lightboxIndex
                      ? "grayscale-0"
                      : "grayscale hover:grayscale-0"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Video Reel Modal Preview */}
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
            className="relative z-10 w-full max-w-[720px] aspect-video bg-[#181c1a] rounded-[8px] overflow-hidden flex flex-col items-center justify-center text-white p-8"
          >
            <img
              src={project.heroImage}
              alt={project.videoLabel}
              className="absolute inset-0 w-full h-full object-cover opacity-35"
            />
            <div className="relative z-10 text-center space-y-2">
              <p className="text-[11px] uppercase tracking-[2px] opacity-75">
                Studio Film Preview
              </p>
              <h3 className="text-[20px] tracking-[1px]">
                {project.videoLabel}
              </h3>
              <p className="text-[12px] opacity-75 max-w-md">
                {project.title} — {project.location} ({project.year})
              </p>
            </div>
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              className="absolute top-3 right-4 z-10 text-white text-[26px] hover:opacity-70"
              aria-label="Close video preview"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </>
  );
}
