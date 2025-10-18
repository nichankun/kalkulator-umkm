"use client";

import * as React from "react";
import Script from "next/script";
import { HeroSection } from "@/components/kalkulator-usaha/herosection";
import { WizardPerhitungan } from "@/components/kalkulator-usaha/wizard/semua-perhitungan";
import { ScrollToTopOnMount } from "@/components/scrolltotoponmount";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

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
      className={cn(
        "min-h-screen bg-background flex flex-col overflow-x-hidden",
        isMobile && "overflow-x-hidden"
      )}
    >
      {/* 🚀 Scroll ke atas saat halaman dibuka */}
      <ScrollToTopOnMount />

      {/* 🧠 Schema.org JSON-LD */}
      <Script
        id="jsonld-seo"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 🌟 Hero Section */}
      <section className="w-full border-b bg-gradient-to-b from-muted/20 to-background py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 text-center">
          <HeroSection />
        </div>
      </section>

      {/* 📊 Kalkulator Wizard */}
      <section id="kalkulator" className="w-full bg-background py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 flex gap-8 items-start">
          <WizardPerhitungan />
        </div>
      </section>
    </main>
  );
}
