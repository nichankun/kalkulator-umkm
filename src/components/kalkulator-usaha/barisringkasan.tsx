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
      className="min-w-0 w-full grid grid-cols-[1fr_auto] items-center gap-4 py-3 border-b last:border-none"
      aria-label={`Ringkasan ${label}`}
    >
      <dt className="truncate text-sm sm:text-base text-muted-foreground font-medium leading-snug">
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
