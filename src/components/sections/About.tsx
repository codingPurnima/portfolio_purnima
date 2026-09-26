import React from "react";
import { aboutPrinciples } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Compass, Shield, Wrench } from "lucide-react";

export function About() {
  const iconList = [
    <Compass key="1" className="w-4 h-4 text-blue-500" />,
    <Wrench key="2" className="w-4 h-4 text-emerald-500" />,
    <Shield key="3" className="w-4 h-4 text-indigo-500" />,
  ];

  return (
    <section id="about" className="py-16 sm:py-20 border-b border-neutral-200/80 dark:border-neutral-800/80">
      <SectionHeading
        number="04"
        title="About & Engineering Approach"
        subtitle="How I think about building software, making trade-offs, and shipping dependable systems."
      />

      <div className="space-y-10">
        {/* Narrative bio */}
        <div className="max-w-3xl space-y-4 text-neutral-700 dark:text-neutral-300 text-sm sm:text-base leading-relaxed">
          <p>
            I am a software developer with a practical, code-first orientation. Rather than chasing ephemeral hype cycles or building toy prototypes, I care about software that solves real operational bottlenecks—such as enforcing valid appointment reservations, preventing unauthorized hostel check-ins, or engineering responsive 60fps mobile gameplay.
          </p>
          <p>
            My foundation is built on modern typed systems: declarative UI architecture in <strong>Flutter</strong>, high-performance async backends in <strong>FastAPI</strong>, authentication services through <strong>Firebase</strong>, and strict relational schemas in <strong>PostgreSQL</strong>.
          </p>
        </div>

        {/* Engineering Principles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          {aboutPrinciples.map((principle, index) => (
            <div
              key={principle.title}
              className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121212] space-y-3 transition-colors"
            >
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">
                  {iconList[index % iconList.length]}
                </div>
                <h4 className="text-sm font-bold text-neutral-900 dark:text-white">
                  {principle.title}
                </h4>
              </div>

              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
