"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ProjectScreenshot } from "@/types";
import { Images } from "lucide-react";

interface ProjectGalleryProps {
  screenshots: ProjectScreenshot[];
  projectTitle: string;
}

export function ProjectGallery({ screenshots, projectTitle }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!screenshots || screenshots.length === 0) return null;

  const activeShot = screenshots[activeIndex];

  return (
    <div className="space-y-3">
      {/* Section label */}
      <div className="flex items-center gap-2 text-xs font-mono font-medium text-neutral-500 uppercase tracking-wider">
        <Images className="w-3.5 h-3.5 text-neutral-400" />
        <span>Screenshots</span>
        <span className="text-neutral-700 dark:text-neutral-600">
          {activeIndex + 1} / {screenshots.length}
        </span>
      </div>

      {/* Primary image */}
      <div className="relative w-full overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 shadow-sm shadow-neutral-200/60 dark:border-neutral-800 dark:bg-neutral-900/60 dark:shadow-none">
        <div className="relative mx-auto aspect-9/16 w-[88%] max-w-75 py-3 sm:max-w-85 sm:py-4">
          <Image
            key={activeShot.src}
            src={activeShot.src}
            alt={activeShot.alt}
            fill
            sizes="(max-width: 640px) 88vw, (max-width: 1024px) 42vw, 340px"
            className="rounded-lg border border-neutral-200/80 bg-white object-contain p-1 dark:border-neutral-700/70 dark:bg-neutral-950"
            priority={activeIndex === 0}
          />
        </div>
      </div>

      {/* Thumbnail strip — only shown when there are multiple screenshots */}
      {screenshots.length > 1 && (
        <div
          className="flex gap-2 overflow-x-auto pb-1"
          style={{ scrollbarWidth: "none" }}
          role="listbox"
          aria-label={`${projectTitle} screenshots`}
        >
          {screenshots.map((shot, idx) => (
            <button
              key={shot.src}
              type="button"
              role="option"
              aria-selected={idx === activeIndex}
              onClick={() => setActiveIndex(idx)}
              className={`relative flex-none w-16 sm:w-20 aspect-9/16 overflow-hidden rounded-md border-2 bg-white transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:ring-offset-1 focus:ring-offset-white dark:bg-neutral-950 dark:focus:ring-offset-[#121212] ${
                idx === activeIndex
                  ? "border-blue-500 dark:border-blue-400"
                  : "border-neutral-200 dark:border-neutral-700 hover:border-neutral-400 dark:hover:border-neutral-500"
              }`}
              aria-label={`View screenshot ${idx + 1}: ${shot.alt}`}
            >
              <Image
                src={shot.src}
                alt=""
                aria-hidden="true"
                fill
                sizes="80px"
                className={`object-contain p-1 transition-opacity duration-150 ${
                  idx === activeIndex ? "opacity-100" : "opacity-60 hover:opacity-80"
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
