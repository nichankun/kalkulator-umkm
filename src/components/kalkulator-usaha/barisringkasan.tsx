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
      className={`
        w-full flex flex-col sm:grid sm:grid-cols-[1fr_auto]
        sm:items-center gap-1 sm:gap-4 py-3 border-b last:border-none
        transition-all
      `}
    >
      {/* Label */}
      <dt className="text-sm sm:text-base text-muted-foreground font-medium">
        {label}
      </dt>

      {/* Value */}
      <dd
        className={`
          font-semibold text-foreground text-lg sm:text-right sm:text-base
          tracking-tight tabular-nums break-words
          bg-muted/20 sm:bg-transparent px-3 sm:px-0 py-1.5 sm:py-0 rounded-md sm:rounded-none
          shadow-[inset_0_1px_0_hsl(var(--border))]
        `}
        style={{
          fontSize: "clamp(1rem, 1vw + 0.7rem, 1.25rem)",
        }}
        title={value}
      >
        {value}
      </dd>
    </dl>
  );
}
