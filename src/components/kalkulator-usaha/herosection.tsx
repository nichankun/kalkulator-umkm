"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

export function HeroSection() {
  const scrollToCalculator = () => {
    const target = document.getElementById("wizard");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="min-w-0 text-center px-4 py-12 sm:py-20 min-h-[70vh] flex flex-col items-center justify-center relative">
      <Badge
        variant="secondary"
        className="mb-6 inline-block bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400 text-white shadow-sm px-4 py-1 text-xs sm:text-sm tracking-wide rounded-full"
      >
        Beta Publik — 100% Gratis
      </Badge>

      <h1 className="font-extrabold tracking-tight leading-tight max-w-4xl mx-auto bg-clip-text text-transparent bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 text-3xl sm:text-5xl md:text-6xl">
        Punya Ide Usaha?{" "}
        <span className="underline decoration-dashed decoration-blue-400 underline-offset-4">
          Wujudkan Sekarang
        </span>
      </h1>

      <p className="mt-5 mx-auto leading-relaxed text-foreground text-sm sm:text-lg max-w-[42rem] text-balance">
        Dalam waktu kurang dari{" "}
        <strong className="text-primary">5 menit</strong>, kamu bisa tahu berapa{" "}
        <strong className="text-primary">modal awal</strong>,{" "}
        <strong className="text-primary">biaya produksi</strong>, dan{" "}
        <strong className="text-primary">potensi keuntungan</strong> dari
        usahamu — bahkan sebelum keluar uang sepeser pun.
      </p>

      <p className="mt-6 mx-auto leading-relaxed text-foreground/80 text-xs sm:text-sm max-w-md">
        Semua perhitungan dilakukan langsung di perangkatmu — tidak ada data
        yang dikirim ke server.
      </p>

      {/* 🔽 Tombol scroll ke bawah */}
      <Button
        onClick={scrollToCalculator}
        variant="ghost"
        size="lg"
        className="mt-10 flex flex-col items-center text-primary hover:text-primary/80 transition-all animate-bounce"
      >
        <ChevronDown className="w-7 h-7 mb-1" />
        <span className="text-sm font-medium">Mulai Hitung Sekarang</span>
      </Button>
    </section>
  );
}
