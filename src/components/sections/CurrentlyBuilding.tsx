import React from "react";
import { currentWorkItems } from "@/data/currentWork";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechBadge } from "@/components/ui/TechBadge";
import { Terminal, GitCommit } from "lucide-react";

export function CurrentlyBuilding() {
  const statusColorMap = {
    "In Progress": "accent" as const,
    "Exploring": "default" as const,
    "Iterating": "success" as const,
  };

  return (
    <section id="current-work" className="py-16 sm:py-20 border-b border-neutral-200/80 dark:border-neutral-800/80">
      <SectionHeading
        number="03"
        title="Currently Building & Exploring"
        subtitle="Active technical explorations, architecture refactoring, and engineering research in progress."
      />

      <div className="space-y-4">
        {currentWorkItems.map((item, index) => (
          <div
            key={index}
            className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121212] transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2.5">
                <GitCommit className="w-4 h-4 text-blue-500" />
                <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
                  {item.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-neutral-500">
                  {item.focusArea}
                </span>
                <TechBadge
                  label={item.status}
                  variant={statusColorMap[item.status]}
                  size="sm"
                />
              </div>
            </div>

            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
              {item.description}
            </p>

            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-neutral-100 dark:border-neutral-800/60">
              <span className="text-[11px] font-mono text-neutral-400 mr-2 flex items-center gap-1">
                <Terminal className="w-3 h-3" /> Stack:
              </span>
              {item.technologies.map((tech) => (
                <TechBadge key={tech} label={tech} variant="subtle" size="sm" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
