import React from "react";
import { capabilities } from "@/data/capabilities";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechBadge } from "@/components/ui/TechBadge";
import { Smartphone, Server, ShieldCheck, Check } from "lucide-react";

export function WhatIBuild() {
  const iconMap = [
    <Smartphone key="1" className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
    <Server key="2" className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
    <ShieldCheck key="3" className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
  ];

  return (
    <section id="capabilities" className="py-16 sm:py-20 border-b border-neutral-200/80 dark:border-neutral-800/80">
      <SectionHeading
        number="02"
        title="What I Build"
        subtitle="Rather than arbitrary skill percentages, here is how my technical competencies map directly to practical software architecture."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {capabilities.map((cap, i) => (
          <div
            key={cap.domain}
            className="flex flex-col justify-between p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121212] transition-colors"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-lg bg-neutral-100 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700/60">
                  {iconMap[i % iconMap.length]}
                </div>
                <span className="font-mono text-xs text-neutral-400">
                  Area 0{i + 1}
                </span>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white">
                  {cap.domain}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {cap.summary}
                </p>
              </div>

              {/* Concrete Examples */}
              <div className="space-y-2 pt-2 border-t border-neutral-100 dark:border-neutral-800/60">
                <div className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider">
                  Demonstrated In
                </div>
                <ul className="space-y-1.5 text-xs text-neutral-600 dark:text-neutral-400">
                  {cap.concreteExamples.map((ex, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="leading-snug">{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Tech chips */}
            <div className="pt-6 mt-4 border-t border-neutral-100 dark:border-neutral-800/60">
              <div className="flex flex-wrap gap-1.5">
                {cap.technologies.map((tech) => (
                  <TechBadge key={tech} label={tech} variant="subtle" size="sm" />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
