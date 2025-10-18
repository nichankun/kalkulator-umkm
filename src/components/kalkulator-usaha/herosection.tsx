"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calculator, Printer } from "lucide-react";

export function HeroSection() {
  const cetakPDF = () => window.print();

  return (
    <section className="text-center px-4 py-12 sm:py-16">
      {/* 🏷️ Status badge */}
      <Badge className="mb-5 inline-block bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white shadow-md px-4 py-1 text-sm tracking-wide rounded-full animate-pulse">
        🚀 Beta Publik — 100% Gratis Selamanya
      </Badge>

      {/* ✨ Judul utama */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl mx-auto bg-clip-text text-transparent bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 animate-gradient">
        Punya Ide Usaha?{" "}
        <span className="underline decoration-dashed decoration-purple-400 underline-offset-4">
          Wujudkan Sekarang 🚀
        </span>
      </h1>

      {/* 📊 Subheading */}
      <p className="mt-5 text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
        💡 Dalam waktu kurang dari <b>5 menit</b>, kamu bisa tahu berapa{" "}
        <b>modal awal</b>, <b>biaya produksi</b>, dan <b>potensi keuntungan</b>{" "}
        dari usahamu — sebelum keluar uang sepeser pun.
      </p>

      {/* ⚙️ CTA Buttons */}
      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
        <Button
          size="lg"
          className="w-full sm:w-auto text-base font-semibold transition-transform hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-purple-500"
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
          className="w-full sm:w-auto text-base font-semibold border-2 hover:border-purple-500 transition-all hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-purple-500"
          onClick={cetakPDF}
        >
          <Printer className="mr-2 h-5 w-5" /> Cetak / Simpan sebagai PDF
        </Button>
      </div>

      {/* 📌 Keterangan kecil */}
      <p className="mt-6 text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
        📊 Semua perhitungan dilakukan langsung di perangkatmu. Data tidak
        pernah dikirim ke server.
      </p>
    </section>
  );
}
