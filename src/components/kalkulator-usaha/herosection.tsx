"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calculator, Printer } from "lucide-react";

export function HeroSection() {
  const cetakPDF = () => window.print();

  return (
    <section className="mb-10 text-center px-4">
      {/* 🏷️ Status badge */}
      <Badge className="mb-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white shadow-md px-4 py-1 text-sm tracking-wide">
        🚀 Beta — 100% Gratis Selamanya
      </Badge>

      {/* ✨ Judul utama */}
      <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight bg-clip-text text-transparent bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 animate-gradient">
        Punya Ide Usaha?{" "}
        <span className="underline decoration-dashed decoration-purple-400">
          Jangan Cuma Mimpi
        </span>
      </h1>

      {/* 📊 Subheading */}
      <p className="mt-4 text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
        💡 Kalkulator ini bantu kamu hitung <b>modal</b>, <b>harga jual</b>, dan{" "}
        <b>keuntungan</b> usaha hanya dalam{" "}
        <span className="font-semibold">5 menit</span>. Langsung tahu potensi
        bisnismu sebelum terjun ke pasar!
      </p>

      {/* ⚙️ CTA Buttons */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
        <Button
          size="lg"
          className="w-full sm:w-auto text-base font-semibold transition-transform hover:scale-[1.03]"
          onClick={() =>
            document
              .getElementById("kalkulator-usaha")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          <Calculator className="mr-2 h-5 w-5" /> Mulai Hitung Sekarang
        </Button>

        <Button
          variant="outline"
          size="lg"
          className="w-full sm:w-auto text-base font-semibold border-2 hover:border-purple-500 transition-all hover:scale-[1.03]"
          onClick={cetakPDF}
        >
          <Printer className="mr-2 h-5 w-5" /> Cetak / Simpan ke PDF
        </Button>
      </div>
    </section>
  );
}
