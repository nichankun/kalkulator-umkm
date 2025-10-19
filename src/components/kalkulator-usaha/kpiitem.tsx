"use client";

import * as React from "react";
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
        "min-w-0 flex flex-col items-start justify-center rounded-lg border bg-card shadow-sm transition-colors hover:shadow-md hover:bg-muted/30 p-4 sm:p-5",
        highlight &&
          "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 shadow-emerald-200"
      )}
      role="group"
      aria-label={`KPI ${label}`}
    >
      <div
        className={cn(
          "w-full min-w-0 uppercase tracking-wide font-medium text-foreground/80 leading-tight truncate",
          highlight && "text-emerald-600 dark:text-emerald-300"
        )}
        style={{ fontSize: "clamp(0.7rem, 0.6vw + 0.55rem, 0.8rem)" }}
        title={label}
      >
        {label}
      </div>

      <div
        className={cn(
          "mt-1 w-full min-w-0 font-bold tracking-tight text-foreground text-right tabular-nums leading-tight break-words",
          highlight && "text-emerald-600 dark:text-emerald-300"
        )}
        style={{
          fontSize: "clamp(1rem, 1.2vw + 0.6rem, 1.75rem)",
          wordBreak: "break-word",
          overflowWrap: "anywhere",
        }}
        title={value}
      >
        {value}
      </div>
    </div>
  );
}
