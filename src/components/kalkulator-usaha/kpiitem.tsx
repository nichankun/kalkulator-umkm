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
  // 🔍 Antisipasi value panjang banget (misal: "Lebih dari 100 tahun 😬")
  const displayValue = value && value.trim() !== "" ? value : "—";
  const isLong = displayValue.length > 24;

  return (
    <div
      className={cn(
        "min-w-0 flex flex-col items-start justify-center rounded-lg border bg-card shadow-sm p-4 sm:p-5 transition-all duration-200 ease-out",
        "hover:shadow-md hover:scale-[1.01] hover:bg-muted/20",
        highlight &&
          "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 shadow-emerald-200"
      )}
      role="group"
      aria-label={`KPI ${label}`}
    >
      {/* 🏷️ Label */}
      <div
        className={cn(
          "w-full min-w-0 uppercase tracking-wide font-medium text-foreground/80 leading-tight text-balance truncate",
          highlight && "text-emerald-600 dark:text-emerald-300"
        )}
        style={{ fontSize: "clamp(0.7rem, 0.6vw + 0.55rem, 0.8rem)" }}
        title={label}
      >
        {label}
      </div>

      {/* 📊 Nilai */}
      <div
        className={cn(
          "mt-1 w-full min-w-0 font-bold tracking-tight text-foreground text-right tabular-nums leading-tight break-words transition-all duration-200",
          highlight && "text-emerald-600 dark:text-emerald-300",
          isLong && "text-sm sm:text-base" // 📉 Turunkan font kalau terlalu panjang
        )}
        style={{
          fontSize: isLong
            ? "clamp(0.85rem, 0.9vw + 0.6rem, 1.3rem)"
            : "clamp(1rem, 1.2vw + 0.6rem, 1.75rem)",
          wordBreak: "break-word",
          overflowWrap: "anywhere",
        }}
        title={displayValue}
      >
        {displayValue}
      </div>
    </div>
  );
}
