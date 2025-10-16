"use client";

import * as React from "react";

interface BarisRingkasanProps {
  label: string;
  value: string;
}

export function BarisRingkasan({ label, value }: BarisRingkasanProps) {
  return (
    <dl
      className="flex items-center justify-between rounded-lg border bg-muted/30 px-3 py-2.5 text-sm"
      aria-label={`Ringkasan ${label}`}
    >
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-semibold text-foreground">{value}</dd>
    </dl>
  );
}
