"use client";

import * as React from "react";

import { Badge } from "@/components/ui/badge";

import { useIsMobile } from "@/hooks/use-mobile";

export function HeroSection() {
  const isMobile = useIsMobile();

  return (
    <section
      className={`text-center px-4 ${
        isMobile ? "py-10" : "py-12 sm:py-16"
      } transition-all`}
    >
      {/* 🏷️ Status badge */}
      <Badge
        variant="secondary"
        className={`mb-5 inline-block bg-gradient-to-r from-[#d97706] via-[#eab308] to-[#f97316] text-white shadow-sm px-4 py-1 ${
          isMobile ? "text-xs" : "text-sm"
        } tracking-wide rounded-full animate-pulse`}
      >
        Beta Publik — 100% Gratis
      </Badge>

      {/* ✨ Judul utama */}
      <h1
        className={`font-extrabold tracking-tight leading-tight max-w-4xl mx-auto bg-clip-text text-transparent bg-gradient-to-br from-[#d97706] via-[#eab308] to-[#f97316] ${
          isMobile
            ? "text-3xl leading-snug"
            : "text-4xl sm:text-5xl md:text-6xl"
        }`}
      >
        Punya Ide Usaha?{" "}
        <span className="underline decoration-dashed decoration-[#eab308] underline-offset-4">
          Wujudkan Sekarang
        </span>
      </h1>

      {/* 📜 Deskripsi */}
      <p
        className={`mt-5 mx-auto leading-relaxed text-foreground ${
          isMobile ? "text-sm max-w-sm" : "text-base sm:text-lg max-w-2xl"
        }`}
      >
        Dalam waktu kurang dari{" "}
        <strong className="text-primary">5 menit</strong>, kamu bisa tahu berapa{" "}
        <strong className="text-primary">modal awal</strong>,{" "}
        <strong className="text-primary">biaya produksi</strong>, dan{" "}
        <strong className="text-primary">potensi keuntungan</strong> dari
        usahamu — bahkan sebelum keluar uang sepeser pun.
      </p>

      {/* ⚙️ CTA Buttons */}
      <div
        className={`mt-10 flex flex-col gap-3 ${
          isMobile ? "w-full" : "sm:flex-row sm:items-center sm:justify-center"
        }`}
      ></div>

      {/* 📌 Keterangan kecil */}
      <p
        className={`mt-6 mx-auto leading-relaxed text-foreground/80 ${
          isMobile ? "text-xs max-w-sm" : "text-xs sm:text-sm max-w-md"
        }`}
      >
        Semua perhitungan dilakukan langsung di perangkatmu — tidak ada data
        yang dikirim ke server.
      </p>
    </section>
  );
}
