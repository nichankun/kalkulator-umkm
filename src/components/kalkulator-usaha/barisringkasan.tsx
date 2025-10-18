"use client";

import * as React from "react";
import { useIsMobile } from "@/hooks/use-mobile"; // ✅ pastikan path hook benar

interface BarisRingkasanProps {
  label: string;
  value: string;
}

export function BarisRingkasan({ label, value }: BarisRingkasanProps) {
  const isMobile = useIsMobile();

  return (
    <dl
      className={`flex items-center justify-between rounded-lg border bg-muted/20 shadow-sm hover:bg-muted/30 transition-colors duration-200 ${
        isMobile ? "px-3 py-2 text-sm" : "px-4 py-3 text-base"
      }`}
      aria-label={`Ringkasan ${label}`}
    >
      {/* 📊 Label */}
      <dt
        className={`text-muted-foreground font-medium leading-snug truncate ${
          isMobile ? "text-xs max-w-[55%]" : "text-sm max-w-[60%]"
        }`}
      >
        {label}
      </dt>

      {/* 📈 Nilai (auto resize + tetap di dalam card) */}
      <dd
        className={`font-semibold text-foreground text-right tracking-tight tabular-nums ${
          isMobile ? "text-sm" : "text-base"
        } transition-[font-size] duration-300`}
        style={{
          fontSize: isMobile
            ? "clamp(0.9rem, 3.5vw, 1rem)" // mobile: 14.4px - 16px
            : "clamp(1rem, 1.5vw, 1.25rem)", // desktop: 16px - 20px
          maxWidth: isMobile ? "45%" : "40%",
          wordBreak: "break-word",
          overflowWrap: "break-word",
        }}
      >
        {value}
      </dd>
    </dl>
  );
}
