import React from "react";
import { profile } from "@/data/profile";
import { StatusDot } from "@/components/ui/StatusDot";
import { CopyButton } from "@/components/ui/CopyButton";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-[#0d0d0d] py-12 transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Col 1: Identity & Location */}
          <div className="space-y-3">
            <div className="font-mono text-sm font-semibold text-neutral-900 dark:text-neutral-100">
              {profile.name}
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-xs">
              Software developer building practical mobile and backend systems.
            </p>
            <div className="pt-1">
              <StatusDot status="available" label={profile.status} />
            </div>
          </div>

          {/* Col 2: Direct Contact */}
          <div className="space-y-3">
            <div className="font-mono text-xs text-neutral-500 uppercase tracking-wider">
              Direct Contact
            </div>
            <div className="text-sm font-mono text-neutral-900 dark:text-neutral-100">
              {profile.email}
            </div>
            <div className="flex items-center gap-2 pt-1">
              <CopyButton text={profile.email} label="Copy Email" />
              <a
                href={`https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(profile.email)}`}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-mono font-medium rounded-md border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              >
                <span>Compose</span>
                <ArrowUpRight className="w-3 h-3 text-neutral-400" />
              </a>
            </div>
          </div>

          {/* Col 3: Coordinates & Online */}
          <div className="space-y-3">
            <div className="font-mono text-xs text-neutral-500 uppercase tracking-wider">
              Network & Coordinates
            </div>
            <div className="flex flex-col space-y-1.5 text-xs font-mono">
              <div className="text-neutral-600 dark:text-neutral-400">
                Location: <span className="text-neutral-900 dark:text-neutral-200">{profile.location}</span>
              </div>
              <div className="text-neutral-600 dark:text-neutral-400">
                Timezone: <span className="text-neutral-900 dark:text-neutral-200">{profile.timezone}</span>
              </div>
              <div className="flex items-center gap-4 pt-2">
                {profile.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors underline underline-offset-4 decoration-neutral-300 dark:decoration-neutral-700"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-neutral-200/60 dark:border-neutral-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-500">
          <div>
            Built with Next.js, TypeScript & Tailwind CSS. Designed for clarity.
          </div>
          <div>
            © {new Date().getFullYear()} {profile.name}
          </div>
        </div>
      </div>
    </footer>
  );
}
