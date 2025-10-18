"use client";

import { cn } from "@/lib/utils";

export function KPIItem({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-start justify-center rounded-xl border bg-card p-4 sm:p-5 shadow-sm transition-all duration-200 hover:shadow-md",
        highlight &&
          "border-emerald-400 bg-emerald-50/50 dark:bg-emerald-900/20 shadow-emerald-100"
      )}
      role="group"
      aria-label={`KPI ${label}`}
    >
      {/* 📊 Label */}
      <div
        className={cn(
          "text-[11px] sm:text-xs uppercase tracking-wide font-medium text-muted-foreground",
          highlight && "text-emerald-700 dark:text-emerald-300"
        )}
      >
        {label}
      </div>

      {/* 📈 Nilai */}
      <div
        className={cn(
          "mt-1 font-bold text-xl sm:text-2xl tracking-tight text-foreground break-words",
          highlight && "text-emerald-700 dark:text-emerald-300"
        )}
      >
        {value}
      </div>
    </div>
  );
}
