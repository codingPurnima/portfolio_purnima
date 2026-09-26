import React from "react";

interface TechBadgeProps {
  label: string;
  variant?: "default" | "accent" | "subtle" | "success";
  size?: "sm" | "md";
}

export function TechBadge({
  label,
  variant = "default",
  size = "sm",
}: TechBadgeProps) {
  const variantStyles = {
    default:
      "bg-neutral-100 dark:bg-neutral-800/80 text-neutral-800 dark:text-neutral-200 border-neutral-200/80 dark:border-neutral-700/60",
    accent:
      "bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-900/60",
    subtle:
      "bg-neutral-50 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-800",
    success:
      "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900/60",
  };

  const sizeStyles =
    size === "sm"
      ? "text-[11px] px-2 py-0.5"
      : "text-xs px-2.5 py-1";

  return (
    <span
      className={`inline-flex items-center font-mono rounded border ${sizeStyles} ${variantStyles[variant]} transition-colors`}
    >
      {label}
    </span>
  );
}
