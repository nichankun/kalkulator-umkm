"use client";

import * as React from "react";
import Script from "next/script";
import { HeroSection } from "@/components/kalkulator-usaha/herosection";
import { WizardPerhitungan } from "@/components/kalkulator-usaha/wizard/semua-perhitungan";
import { ScrollManager } from "@/components/ScrollManager"; // ✅ Scroll top handler

export default function Page() {
  const jsonLd = React.useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Kalkulator Usaha UMKM – Hitung Modal & Laba Instan",
      description:
        "Alat bantu online gratis untuk menghitung modal, biaya produksi, dan estimasi laba usaha UMKM secara cepat.",
      url: "https://kalkulatorumkm.id",
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Beranda",
            item: "https://kalkulatorumkm.id",
          },
        ],
      },
    }),
    []
  );

  return (
    <main className="min-h-screen bg-background flex flex-col overflow-x-hidden">
      {/* 🧭 Scroll ke atas otomatis saat route berubah */}
      <ScrollManager />

      {/* 📈 SEO JSON-LD Schema */}
      <Script
        id="jsonld-seo"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 🌟 Hero Section */}
      <section className="w-full border-b bg-gradient-to-b from-muted/20 to-background py-12 sm:py-20 px-4">
        <div className="mx-auto max-w-screen-xl text-center">
          <HeroSection />
        </div>
      </section>

      {/* 📊 Kalkulator Wizard */}
      <section className="w-full mx-auto px-4 md:px-8 py-16 sm:py-20 max-w-screen-2xl">
        <WizardPerhitungan />
      </section>
    </main>
  );
}
