"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calculator, Printer } from "lucide-react";

export function HeroSection() {
  const cetakPDF = () => window.print();

  return (
    <section className="text-center px-4 py-12 sm:py-16">
      {/* 🏷️ Status badge */}
      <Badge
        variant="secondary"
        className="mb-5 inline-block bg-gradient-to-r from-[#d97706] via-[#eab308] to-[#f97316] text-white shadow-sm px-4 py-1 text-sm tracking-wide rounded-full animate-pulse"
      >
        Beta Publik — 100% Gratis
      </Badge>

      {/* ✨ Judul utama */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl mx-auto bg-clip-text text-transparent bg-gradient-to-br from-[#d97706] via-[#eab308] to-[#f97316]">
        Punya Ide Usaha?{" "}
        <span className="underline decoration-dashed decoration-[#eab308] underline-offset-4">
          Wujudkan Sekarang
        </span>
      </h1>

      <p className="mt-5 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed text-foreground">
        Dalam waktu kurang dari{" "}
        <strong className="text-primary">5 menit</strong>, kamu bisa tahu berapa{" "}
        <strong className="text-primary">modal awal</strong>,{" "}
        <strong className="text-primary">biaya produksi</strong>, dan{" "}
        <strong className="text-primary">potensi keuntungan</strong> dari
        usahamu — bahkan sebelum keluar uang sepeser pun.
      </p>

      {/* ⚙️ CTA Buttons */}
      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
        <Button
          size="lg"
          className="w-full sm:w-auto text-base font-semibold transition-transform hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-primary"
          onClick={() =>
            document
              .getElementById("wizard")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          <Calculator className="mr-2 h-5 w-5" /> Mulai Hitung Sekarang
        </Button>

        <Button
          variant="outline"
          size="lg"
          className="w-full sm:w-auto text-base font-semibold border-2 hover:border-primary transition-all hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-primary"
          onClick={cetakPDF}
        >
          <Printer className="mr-2 h-5 w-5" /> Cetak / Simpan PDF
        </Button>
      </div>

      {/* 📌 Keterangan kecil */}
      <p className="mt-6 text-xs sm:text-sm text-foreground/80 max-w-md mx-auto leading-relaxed">
        Semua perhitungan dilakukan langsung di perangkatmu — tidak ada data
        yang dikirim ke server.
      </p>
    </section>
  );
}
