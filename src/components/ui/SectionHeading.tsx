import React from "react";

interface SectionHeadingProps {
  number: string;
  title: string;
  subtitle?: string;
  id?: string;
}

export function SectionHeading({
  number,
  title,
  subtitle,
  id,
}: SectionHeadingProps) {
  return (
    <div id={id} className="mb-10 pt-4">
      <div className="flex items-center gap-2 mb-2">
        <span className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400 tracking-wider">
          {"//"} {number}
        </span>
        <div className="h-px flex-1 max-w-15 bg-neutral-200 dark:bg-neutral-800" />
      </div>
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
