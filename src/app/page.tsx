"use client";

import * as React from "react";
import Script from "next/script";
import { HeroSection } from "@/components/kalkulator-usaha/herosection";
import { WizardPerhitungan } from "@/components/kalkulator-usaha/wizard/semua-perhitungan";
import { ScrollToTopOnMount } from "@/components/scrolltotoponmount";
import { useIsMobile } from "@/hooks/use-mobile";

export default function Page() {
  const isMobile = useIsMobile();

  const jsonLd = {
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
  };

  return (
    <main
      className={`min-h-screen bg-background flex flex-col ${
        isMobile ? "overflow-x-hidden" : ""
      }`}
    >
      {/* 🚀 Auto scroll ke atas saat pertama kali dibuka */}
      <ScrollToTopOnMount />

      {/* 🧠 Schema.org JSON-LD */}
      <Script
        id="jsonld-seo"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 🌟 Hero Section */}
      <section
        className={`w-full border-b bg-gradient-to-b from-muted/20 to-background${
          isMobile ? "py-10 px-4" : "py-12 sm:py-16 px-4"
        }`}
      >
        <div
          className={`mx-auto text-center ${
            isMobile ? "max-w-lg" : "max-w-5xl xl:max-w-6xl"
          }`}
        >
          <HeroSection />
        </div>
      </section>
      {/* 📊 Kalkulator Wizard */}
      <section
        className={`w-full mx-auto ${
          isMobile
            ? "px-4 py-10 max-w-2xl"
            : "px-4 md:px-8 py-12 sm:py-16 max-w-[1400px]"
        }`}
      >
        <WizardPerhitungan />
      </section>
    </main>
  );
}
