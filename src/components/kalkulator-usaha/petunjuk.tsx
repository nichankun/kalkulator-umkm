"use client";

import React from "react";

export function Petunjuk({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border bg-muted/30 p-3 text-sm text-muted-foreground">
      {children}
    </div>
  );
}
