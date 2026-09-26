import React from "react";
import { profile } from "@/data/profile";
import { ArrowRight, MessageSquareCode, Layers } from "lucide-react";

export function FreelanceSection() {
  return (
    <section id="freelance" className="py-14 sm:py-16 border-b border-neutral-200/80 dark:border-neutral-800/80">
      <div className="relative rounded-2xl border border-neutral-300 dark:border-neutral-700 bg-linear-to-b from-neutral-50/80 to-neutral-100/40 dark:from-neutral-900/80 dark:to-neutral-900/30 p-8 sm:p-10 transition-colors">
        {/* Subtle decorative grid/badge line */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-neutral-200/80 dark:border-neutral-800">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400 tracking-wider">
              {"// COLLABORATION"}
            </span>
            <span className="text-neutral-300 dark:text-neutral-700">•</span>
            <span className="font-mono text-xs text-neutral-600 dark:text-neutral-400">
              Selected Engagements
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-blue-200 dark:border-blue-900/80 bg-blue-50/60 dark:bg-blue-950/40 text-[11px] font-mono text-blue-700 dark:text-blue-300">
            <MessageSquareCode className="w-3 h-3" />
            <span>Open for select freelance projects</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Have a product idea or a workflow that needs software?
            </h3>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-2xl">
              I’m open to selected freelance projects involving mobile apps, full-stack applications, backend APIs, and workflow-focused tools. If you are building a new application or modernizing an existing system, I can help design, build, and ship it.
            </p>

            <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs text-neutral-500 dark:text-neutral-400">
              <span className="inline-flex items-center gap-1">
                <Layers className="w-3 h-3 text-neutral-400" /> Mobile Apps (Flutter)
              </span>
              <span>•</span>
              <span>REST APIs (FastAPI)</span>
              <span>•</span>
              <span>PostgreSQL Architecture</span>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-center gap-3">
            <a
              href={`https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(profile.email)}?subject=Project%20Inquiry%20-%20Freelance%20Software`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 text-sm font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-colors shadow-sm w-full sm:w-auto text-center"
            >
              <span>Start a conversation</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <span className="text-[11px] font-mono text-neutral-500 dark:text-neutral-400">
              Direct response within 24–48 hours
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
