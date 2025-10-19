"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export function KPIItem({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value?: string;
  highlight?: boolean;
}) {
  const displayValue = value && value.trim() !== "" ? value : "—";
  const isLong = displayValue.length > 24;

  return (
    <div
      className={cn(
        "min-w-0 flex flex-col justify-center p-3 sm:p-4 border-b last:border-none transition-colors",
        highlight && "bg-emerald-50 dark:bg-emerald-900/20"
      )}
      role="group"
      aria-label={`KPI ${label}`}
    >
      {/* 🏷️ Label */}
      <div
        className={cn(
          "w-full text-xs sm:text-sm font-medium text-muted-foreground leading-tight truncate",
          highlight && "text-emerald-600 dark:text-emerald-300"
        )}
        title={label}
      >
        {label}
      </div>

      {/* 📊 Nilai */}
      <div
        className={cn(
          "mt-0.5 w-full font-semibold tracking-tight text-foreground text-right tabular-nums break-words",
          highlight && "text-emerald-600 dark:text-emerald-300",
          isLong && "text-sm sm:text-base"
        )}
        style={{
          fontSize: isLong
            ? "clamp(0.8rem, 0.7vw + 0.6rem, 1rem)"
            : "clamp(0.9rem, 0.8vw + 0.7rem, 1.1rem)",
        }}
        title={displayValue}
      >
        {displayValue}
      </div>
    </div>
  );
}
