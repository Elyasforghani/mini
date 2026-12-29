"use client";

import { useEffect, useState } from "react";
import { EmblemMark, TaperedDivider } from "./BrandMarks";

interface FolioFrameProps {
  children: React.ReactNode;
  maxWidthClass?: string;
  showPreloader?: boolean;
  className?: string;
}

export function FolioFrame({
  children,
  maxWidthClass = "max-w-[1200px]",
  showPreloader = true,
  className = "",
}: FolioFrameProps) {
  const [preloaderDone, setPreloaderDone] = useState(!showPreloader);

  useEffect(() => {
    if (!showPreloader) return;
    const timer = window.setTimeout(() => setPreloaderDone(true), 680);
    return () => window.clearTimeout(timer);
  }, [showPreloader]);

  return (
    <div
      id="content"
      className={`relative w-full ${maxWidthClass} h-[calc(100dvh-110px)] md:h-[calc(100dvh-160px)] lg:h-[540px] flex items-stretch mx-auto px-2 sm:px-4 ${className}`}
    >
      <TaperedDivider className="h-full" />
      <div className="relative flex-1 min-w-0 h-full overflow-hidden nx-fade-in">
        {children}

        {!preloaderDone && (
          <div
            aria-hidden="true"
            className="absolute inset-0 z-10 flex items-center justify-center bg-white nx-preloader-anim"
          >
            <EmblemMark className="w-12 h-12" />
          </div>
        )}
      </div>
      <TaperedDivider className="h-full" />
    </div>
  );
}
