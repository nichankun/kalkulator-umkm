"use client";

import * as React from "react";

export function BarisRingkasan({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <dl
      className="min-w-0 w-full grid grid-cols-[1fr_auto] items-center gap-4 rounded-lg border bg-muted/10 px-5 py-3.5 shadow-sm hover:bg-muted/20 transition-colors"
      aria-label={`Ringkasan ${label}`}
    >
      <dt className="truncate text-muted-foreground text-sm sm:text-base font-medium leading-snug">
        {label}
      </dt>
      <dd
        className="font-semibold text-right tracking-tight tabular-nums leading-tight break-words text-foreground"
        style={{ fontSize: "clamp(1rem, 1.2vw + 0.6rem, 1.3rem)" }}
        title={value}
      >
        {value}
      </dd>
    </dl>
  );
}
