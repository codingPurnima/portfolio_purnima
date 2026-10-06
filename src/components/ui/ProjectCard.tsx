"use client";

import React, { useEffect, useRef, useState } from "react";
import { Project } from "@/types";
import { TechBadge } from "./TechBadge";
import { GithubIcon } from "./Icons";
import { ProjectGallery } from "./ProjectGallery";
import { ExternalLink, CheckCircle2, Cpu, Package } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // If user prefers reduced motion, CSS motion-reduce rules handle immediate visibility.
    // We avoid setting state synchronously inside effect to prevent cascading renders.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const currentCard = cardRef.current;
    if (!currentCard || !("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          setIsRevealed(true);
          observer.disconnect(); // One-shot trigger: disconnect immediately
        }
      },
      {
        root: null,
        rootMargin: "0px 0px -40px 0px",
        threshold: 0.1,
      }
    );

    observer.observe(currentCard);

    return () => {
      observer.disconnect();
    };
  }, []);

  const statusVariantMap = {
    Shipped: "success" as const,
    "Completed MVP": "accent" as const,
    Active: "default" as const,
  };

  return (
    <article
      ref={cardRef}
      className="group relative rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121212] overflow-hidden transition-all duration-200 hover:border-neutral-300 dark:hover:border-neutral-700 hover:shadow-sm"
    >
      {/* Top Meta Bar */}
      <div
        className={`px-6 py-4 border-b border-neutral-100 dark:border-neutral-800/80 bg-neutral-50/60 dark:bg-neutral-900/40 flex flex-wrap items-center justify-between gap-3 transition-opacity duration-300 ease-out motion-reduce:opacity-100 motion-reduce:transition-none ${
          isRevealed ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs font-semibold text-neutral-500">
            0{index + 1}
          </span>
          <span className="text-neutral-300 dark:text-neutral-700">•</span>
          <span className="font-mono text-xs text-neutral-600 dark:text-neutral-400">
            {project.category}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <TechBadge
            label={project.status}
            variant={statusVariantMap[project.status]}
            size="sm"
          />
        </div>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        {/* Project Information: Subtle slide reveal from the left */}
        <div
          className={`space-y-6 transition-[transform,opacity] duration-500 ease-out motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none ${
            isRevealed
              ? "translate-x-0 opacity-100"
              : "-translate-x-50 opacity-0"
          }`}
        >
          {/* Header & Tagline */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                {project.title}
              </h3>

              {project.packageOrRepo?.packageName && (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800/60 px-2 py-0.5 rounded border border-neutral-200 dark:border-neutral-700/60">
                  <Package className="w-3 h-3 text-neutral-400" />
                  {project.packageOrRepo.packageName}
                </span>
              )}
            </div>
            <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300 leading-snug">
              {project.tagline}
            </p>
          </div>

          {/* Narrative Overview */}
          <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
            {project.overview}
          </p>

          {/* Screenshot Gallery — only rendered when screenshots are provided */}
                     {/* Screenshot Gallery — only rendered when screenshots are provided */}
           {project.screenshots && project.screenshots.length > 0 ? (
             <ProjectGallery
               screenshots={project.screenshots}
               projectTitle={project.title}
             />
           ) : (
             <div className="h-48 bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-sm text-neutral-500">
               No screenshots available
             </div>
           )}
            <ProjectGallery
              screenshots={project.screenshots}
              projectTitle={project.title}
            />
          )}

          {/* Implemented Features Grid / List */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-2 text-xs font-mono font-medium text-neutral-900 dark:text-neutral-200 uppercase tracking-wider">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              Implemented Functionality
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-neutral-600 dark:text-neutral-400">
              {project.implementedFeatures.map((feature, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-neutral-400 select-none mt-0.5">•</span>
                  <span className="leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Project Visual / Technical Highlights: Subtle slide reveal from opposite direction (right) */}
        <div
          className={`space-y-6 transition-[transform,opacity] duration-500 ease-out motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none ${
            isRevealed
              ? "translate-x-0 opacity-100"
              : "translate-x-4 opacity-0"
          }`}
        >
          {/* Technical Highlights / Engineering Focus */}
          <div className="p-4 rounded-lg bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200/80 dark:border-neutral-800 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono font-medium text-neutral-800 dark:text-neutral-200">
              <Cpu className="w-3.5 h-3.5 text-neutral-500" />
              <span>Architecture & Technical Highlights</span>
            </div>
            <ul className="space-y-1.5 text-xs text-neutral-600 dark:text-neutral-400">
              {project.technicalHighlights.map((highlight, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-blue-500 font-mono text-[10px] mt-0.5">›</span>
                  <span className="leading-relaxed">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack Breakdown */}
          <div className="pt-2 space-y-2">
            <div className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider">
              Technology Stack
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.frontend.map((t) => (
                <TechBadge key={t} label={t} variant="default" />
              ))}
              {project.stack.backend?.map((t) => (
                <TechBadge key={t} label={t} variant="accent" />
              ))}
              {project.stack.database?.map((t) => (
                <TechBadge key={t} label={t} variant="subtle" />
              ))}
              {project.stack.authOrTools?.map((t) => (
                <TechBadge key={t} label={t} variant="subtle" />
              ))}
            </div>
          </div>

          {/* Actions / Repos */}
          <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800/80 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {project.packageOrRepo?.frontendGithubUrl && (
                <a
                  href={project.packageOrRepo.frontendGithubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>Source Code- Frontend</span>
                </a>
              )}
              {project.packageOrRepo?.backendGithubUrl && (
                <a
                  href={project.packageOrRepo.backendGithubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>Source Code- Backend</span>
                </a>
              )}

              {project.packageOrRepo?.liveUrl && (
                <a
                  href={project.packageOrRepo.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-blue-600 dark:text-blue-400 hover:underline transition-all"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            <div className="text-[11px] font-mono text-neutral-400 dark:text-neutral-500">
              Validated implementation
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
