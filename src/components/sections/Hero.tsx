import React from "react";
import { profile } from "@/data/profile";
import { StatusDot } from "@/components/ui/StatusDot";
import { GithubIcon } from "@/components/ui/Icons";
import { ArrowDown, Mail, ArrowUpRight, Terminal } from "lucide-react";

export function Hero() {
  return (
    <section className="pt-16 pb-16 sm:pt-24 sm:pb-20 border-b border-neutral-200/80 dark:border-neutral-800/80">
      <div className="space-y-8">
        {/* Availability badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-neutral-200 dark:border-neutral-800 bg-neutral-100/60 dark:bg-neutral-900/60 text-xs">
          <StatusDot status="available" />
          <span className="font-mono text-neutral-700 dark:text-neutral-300">
            {profile.status}
          </span>
        </div>

        {/* Main Headline & Description */}
        <div className="space-y-4 max-w-3xl">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white leading-[1.15]">
            Building practical mobile and backend systems.
          </h1>

          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal">
            I am <span className="font-semibold text-neutral-900 dark:text-white">Purnima Pandey</span>, a software developer experienced in{" "}
            <span className="font-mono text-neutral-900 dark:text-white bg-neutral-100 dark:bg-neutral-800 px-1 py-0.5 rounded text-sm sm:text-base">
              Flutter
            </span>
            ,{" "}
            <span className="font-mono text-neutral-900 dark:text-white bg-neutral-100 dark:bg-neutral-800 px-1 py-0.5 rounded text-sm sm:text-base">
              FastAPI
            </span>
            ,{" "}
            <span className="font-mono text-neutral-900 dark:text-white bg-neutral-100 dark:bg-neutral-800 px-1 py-0.5 rounded text-sm sm:text-base">
              PostgreSQL
            </span>
            , and{" "}
            <span className="font-mono text-neutral-900 dark:text-white bg-neutral-100 dark:bg-neutral-800 px-1 py-0.5 rounded text-sm sm:text-base">
              Firebase
            </span>
            . I focus on concrete implementations, data integrity, and shipping clean software that solves actual workflow problems.
          </p>
        </div>

        {/* Direct Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 text-xs sm:text-sm font-medium hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-colors"
          >
            <span>View Shipped Projects</span>
            <ArrowDown className="w-4 h-4" />
          </a>

          <a
            href="https://github.com/codingPurnima"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 text-xs sm:text-sm font-medium hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            <span>GitHub Repositories</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 text-xs sm:text-sm font-medium hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Contact Directly</span>
          </a>
        </div>

        {/* Fact-based Technical Overview Grid (No fake stats) */}
        <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-4 rounded-lg border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30">
            <div className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-neutral-400" />
              Core Competencies
            </div>
            <div className="text-xs sm:text-sm font-medium text-neutral-900 dark:text-neutral-200">
              Cross-Platform Mobile & REST APIs
            </div>
            <div className="text-xs text-neutral-500 font-mono mt-0.5">
              Flutter, FastAPI, Firebase
            </div>
          </div>

          <div className="p-4 rounded-lg border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30">
            <div className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider mb-1">
              Data & Infrastructure
            </div>
            <div className="text-xs sm:text-sm font-medium text-neutral-900 dark:text-neutral-200">
              Relational Storage & JWT Auth
            </div>
            <div className="text-xs text-neutral-500 font-mono mt-0.5">
              PostgreSQL, Neon, MySQL, OpenCV
            </div>
          </div>

          <div className="p-4 rounded-lg border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30">
            <div className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider mb-1">
              Execution Discipline
            </div>
            <div className="text-xs sm:text-sm font-medium text-neutral-900 dark:text-neutral-200">
              End-to-End Implementation
            </div>
            <div className="text-xs text-neutral-500 font-mono mt-0.5">
              Mobile releases, schemas & dashboards
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
