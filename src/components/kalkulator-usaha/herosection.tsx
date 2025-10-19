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
    <section className="w-full min-h-[85vh] flex flex-col items-center justify-center text-center bg-background px-4 py-20">
      <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground">
          Hitung Modal dan Laba Usaha
        </h1>

        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          Dapatkan estimasi <strong>modal awal</strong>,{" "}
          <strong>biaya produksi</strong>, dan <strong>keuntungan</strong> —
          semua dihitung langsung di perangkatmu.
        </p>

        <p className="text-sm sm:text-base text-muted-foreground/80">
          💡 Perhitungan berjalan lokal. Tidak ada data yang dikirim ke server.
        </p>

        <div className="pt-6">
          <Button
            onClick={scrollToCalculator}
            size="lg"
            className="px-6 py-3 rounded-full font-medium text-base bg-primary text-primary-foreground hover:bg-primary/90 transition"
          >
            <ChevronDown className="mr-2 h-5 w-5" />
            Mulai Sekarang
          </Button>
        </div>
      </div>
    </section>
  );
}
