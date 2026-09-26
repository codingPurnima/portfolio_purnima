import React from "react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CopyButton } from "@/components/ui/CopyButton";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { Mail, ArrowUpRight, Clock, MapPin } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-20">
      <SectionHeading
        number="05"
        title="Get in Touch"
        subtitle="Whether you are discussing engineering opportunities, collaboration, or code architecture, my inbox is open."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Email & Direct Outreach Card */}
        <div className="p-6 sm:p-8 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121212] space-y-6">
          <div className="space-y-2">
            <div className="text-xs font-mono text-neutral-500 uppercase tracking-wider flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-blue-500" /> Primary Communication
            </div>
            <div className="text-lg sm:text-xl font-mono font-medium text-neutral-900 dark:text-white break-all">
              {profile.email}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <CopyButton text={profile.email} label="Copy Email Address" />
            <a
              href={`https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(
                profile.email
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-mono font-medium rounded-md bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-colors"
            >
              <span>GMail - Compose</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>

          <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800/80 space-y-2 text-xs font-mono text-neutral-600 dark:text-neutral-400">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-neutral-400" />
              <span>Location: {profile.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-neutral-400" />
              <span>Timezone: {profile.timezone}</span>
            </div>
          </div>
        </div>

        {/* Socials & Repositories Card */}
        <div className="p-6 sm:p-8 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121212] space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="text-xs font-mono text-neutral-500 uppercase tracking-wider">
              Profiles & Code
            </div>

            <div className="space-y-3 font-mono text-sm">
              <a
                href={profile.socials.find((s) => s.label === "GitHub")?.url || "https://github.com/codingPurnima"}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg border border-neutral-200/80 dark:border-neutral-800/80 hover:border-neutral-300 dark:hover:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-900/30 flex items-center justify-between transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <GithubIcon className="w-4 h-4 text-neutral-700 dark:text-neutral-300" />
                  <span className="text-neutral-800 dark:text-neutral-200">GitHub</span>
                </div>
                <span className="text-xs text-neutral-500 flex items-center gap-1">
                  @Purnima-Pandey
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>

              <a
                href={profile.socials.find((s) => s.label === "LinkedIn")?.url || "https://linkedin.com"}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg border border-neutral-200/80 dark:border-neutral-800/80 hover:border-neutral-300 dark:hover:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-900/30 flex items-center justify-between transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <LinkedinIcon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span className="text-neutral-800 dark:text-neutral-200">LinkedIn</span>
                </div>
                <span className="text-xs text-neutral-500 flex items-center gap-1">
                  /in/purnima-p-84b80b286/
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200/60 dark:border-neutral-800/60 text-xs text-neutral-600 dark:text-neutral-400">
            Prefers email for technical proposals, project briefs, or role inquiries.
          </div>
        </div>
      </div>
    </section>
  );
}
