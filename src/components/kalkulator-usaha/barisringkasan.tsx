"use client";

import * as React from "react";

interface BarisRingkasanProps {
  label: string;
  value: string;
}

export function BarisRingkasan({ label, value }: BarisRingkasanProps) {
  return (
    <dl
      className="min-w-0 w-full grid grid-cols-[1fr_auto] items-center gap-3 rounded-xl border bg-muted/20 px-4 py-3 shadow-sm hover:bg-muted/30 transition-colors"
      aria-label={`Ringkasan ${label}`}
    >
      {/* Label */}
      <dt className="min-w-0 text-muted-foreground text-sm sm:text-base font-medium leading-snug truncate text-balance">
        {label}
      </dt>

      {/* Nilai */}
      <dd
        className="max-w-full font-semibold text-right tracking-tight tabular-nums leading-tight break-words"
        style={{
          fontSize: "clamp(0.95rem, 1.2vw + 0.5rem, 1.25rem)",
          wordBreak: "break-word",
          overflowWrap: "anywhere",
        }}
        title={value}
      >
        {value}
      </dd>
    </dl>
  );
}
