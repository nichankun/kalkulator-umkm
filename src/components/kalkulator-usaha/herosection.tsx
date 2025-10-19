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
    <section className="w-full min-h-[85vh] flex flex-col items-center justify-center text-center bg-gradient-to-b from-background to-muted/20 px-4 py-20 relative">
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground">
          Hitung Modal & Laba Usaha Kamu
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          Dapatkan estimasi <strong>modal awal</strong>,{" "}
          <strong>biaya produksi</strong>, dan <strong>keuntungan</strong>{" "}
          sebelum kamu memulai usaha — semua dihitung langsung di perangkatmu.
        </p>
        <p className="text-sm sm:text-base text-muted-foreground/80 max-w-xl mx-auto">
          💡 Tidak ada data yang dikirim ke server. Semua perhitungan berjalan
          lokal dan aman.
        </p>
        <div className="pt-8">
          <Button
            onClick={scrollToCalculator}
            size="lg"
            className="px-6 py-3 rounded-full font-medium text-base shadow-sm bg-primary text-primary-foreground hover:bg-primary/90 transition"
          >
            <ChevronDown className="mr-2 h-5 w-5" />
            Mulai Hitung Sekarang
          </Button>
        </div>
      </div>
    </section>
  );
}
