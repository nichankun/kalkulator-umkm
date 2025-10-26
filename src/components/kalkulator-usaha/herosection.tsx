// src/components/HeroSection.tsx
"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { InstallPromptButton } from "../buttoninstall";
export function HeroSection() {
  const scrollToCalculator = React.useCallback(() => {
    document.getElementById("wizard")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <section className="relative w-full min-h-[85vh] flex flex-col items-center justify-center text-center px-4 py-20 overflow-hidden bg-gradient-to-b from-[hsl(var(--primary)/0.05)] via-[hsl(var(--background))] to-[hsl(var(--muted)/0.4)] transition-colors duration-500">
      {/* ✳️ Pola latar mengikuti warna tema */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,hsl(var(--primary)/0.08)_1px,transparent_0)] [background-size:24px_24px]"
      />

      {/* ✨ Glow dinamis dari warna utama */}
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[120%] h-[120%] bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.15)_0%,transparent_70%)] blur-3xl opacity-70"
      />

      {/* Konten utama */}
      <div className="relative z-10 max-w-2xl mx-auto space-y-6">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight text-foreground">
          Hitung Modal & Laba Usaha
        </h1>

        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          Dapatkan estimasi <strong>modal awal</strong>,{" "}
          <strong>biaya produksi</strong>, dan <strong>keuntungan</strong> —{" "}
          semuanya langsung di perangkatmu.
        </p>

        <p className="text-sm sm:text-base text-muted-foreground/80">
          Semua data hanya tersimpan lokal di browsermu.
        </p>

        <div className="pt-8">
          <Button onClick={scrollToCalculator} size="lg" className="gap-2">
            <ChevronDown className="h-5 w-5" />
            Mulai Sekarang
          </Button>
          <div className="pt-8">
            <InstallPromptButton />
          </div>
        </div>
      </div>
    </section>
  );
}
