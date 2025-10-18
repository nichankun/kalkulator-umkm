"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";

export function KPIItem({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  const isMobile = useIsMobile();

  return (
    <div
      className={cn(
        "flex flex-col items-start justify-center rounded-lg border bg-card shadow-sm transition-colors duration-200 hover:shadow-md hover:bg-muted/30",
        isMobile ? "p-3" : "p-4 sm:p-5",
        highlight &&
          "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 shadow-emerald-200"
      )}
      role="group"
      aria-label={`KPI ${label}`}
    >
      {/* 📊 Label – sekarang juga responsif */}
      <div
        className={cn(
          "uppercase tracking-wide font-medium text-foreground/80 leading-tight w-full truncate",
          highlight && "text-emerald-600 dark:text-emerald-300"
        )}
        style={{
          fontSize: isMobile
            ? "clamp(0.625rem, 2.5vw, 0.75rem)" // 10px - 12px
            : "clamp(0.7rem, 1.2vw, 0.8rem)", // 11.2px - 12.8px
          maxWidth: "100%",
        }}
        title={label} // ✨ tooltip jika teks terlalu panjang
      >
        {label}
      </div>

      {/* 📈 Nilai – auto resize dan tidak keluar card */}
      <div
        className={cn(
          "mt-1 font-bold tracking-tight text-foreground text-right tabular-nums w-full leading-tight break-words",
          highlight && "text-emerald-600 dark:text-emerald-300"
        )}
        style={{
          fontSize: isMobile
            ? "clamp(0.9rem, 4vw, 1.25rem)" // ~14.4px - 20px
            : "clamp(1.1rem, 2vw, 1.75rem)", // ~17.6px - 28px
          wordBreak: "break-word",
          overflowWrap: "break-word",
          maxWidth: "100%",
        }}
        title={value} // ✨ tampilkan angka full saat hover
      >
        {value}
      </div>
    </div>
  );
}
