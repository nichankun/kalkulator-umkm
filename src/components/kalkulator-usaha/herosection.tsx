"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

export function HeroSection() {
  const scrollToCalculator = () => {
    const target = document.getElementById("wizard");
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className={`
        relative w-full min-h-[85vh] flex flex-col items-center justify-center text-center px-4 py-20
        overflow-hidden bg-gradient-to-b from-emerald-50 via-background to-muted/40
      `}
    >
      {/* 🌟 Layer pola halus */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,theme(colors.emerald.300/10)_1px,transparent_0)] [background-size:24px_24px]"
      />

      {/* ✨ Layer efek cahaya modern */}
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[120%] h-[120%] bg-gradient-to-b from-emerald-300/20 via-transparent to-transparent blur-3xl"
      />

      <div className="relative z-10 max-w-2xl mx-auto space-y-6">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-foreground leading-tight">
          Hitung Modal & Laba Usaha
        </h1>

        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          Dapatkan estimasi <strong>modal awal</strong>,{" "}
          <strong>biaya produksi</strong>, dan <strong>keuntungan</strong> —
          semuanya dihitung langsung di perangkatmu.
        </p>

        <p className="text-sm sm:text-base text-muted-foreground/80">
          Perhitungan berjalan lokal. Tidak ada data yang dikirim ke server.
        </p>

        <div className="pt-8">
          <Button
            onClick={scrollToCalculator}
            size="lg"
            className="px-8 py-3 rounded-full font-semibold text-base bg-primary text-primary-foreground hover:bg-primary/90 transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            <ChevronDown className="mr-2 h-5 w-5" />
            Mulai Sekarang
          </Button>
        </div>
      </div>
    </section>
  );
}
