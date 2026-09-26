import React from "react";

interface StatusDotProps {
  status?: "available" | "active" | "offline";
  label?: string;
  size?: "sm" | "md";
}

export function StatusDot({ status = "available", label, size = "sm" }: StatusDotProps) {
  const dotColor =
    status === "available"
      ? "bg-emerald-500"
      : status === "active"
      ? "bg-blue-500"
      : "bg-neutral-500";

  const pingColor =
    status === "available"
      ? "bg-emerald-400"
      : status === "active"
      ? "bg-blue-400"
      : "bg-neutral-400";

  const sizeClasses = size === "sm" ? "w-2 h-2" : "w-2.5 h-2.5";

  return (
    <span className="inline-flex items-center gap-2">
      <span className="relative flex h-2.5 w-2.5">
        <span
          className={`animate-ping absolute inline-flex h-full w-full rounded-full ${pingColor} opacity-75`}
        />
        <span
          className={`relative inline-flex rounded-full ${sizeClasses} ${dotColor}`}
        />
      </span>
      {label && (
        <span className="font-mono text-xs text-neutral-600 dark:text-neutral-400">
          {label}
        </span>
      )}
    </span>
  );
}
