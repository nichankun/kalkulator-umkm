"use client";

import * as React from "react";

interface BarisRingkasanProps {
  label: string;
  value: string;
}

export function BarisRingkasan({ label, value }: BarisRingkasanProps) {
  return (
    <dl
      className="flex items-center justify-between rounded-lg border bg-muted/20 px-4 py-3 text-sm sm:text-base shadow-sm hover:bg-muted/30 transition-colors duration-200"
      aria-label={`Ringkasan ${label}`}
    >
      <dt className="text-muted-foreground font-medium leading-snug">
        {label}
      </dt>
      <dd className="font-semibold text-foreground text-right tracking-tight tabular-nums">
        {value}
      </dd>
    </dl>
  );
}
