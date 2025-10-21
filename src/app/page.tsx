"use client";

import Script from "next/script";
import { HeroSection } from "@/components/kalkulator-usaha/herosection";
import { WizardPerhitungan } from "@/components/kalkulator-usaha/wizard/semua-perhitungan";
import { ScrollManager } from "@/components/ScrollManager";

export default function Page() {
  // 📊 SEO Schema.org JSON-LD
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
    <main className="min-h-screen flex flex-col bg-background text-foreground overflow-x-hidden">
      {/* 🌀 Scroll Manager (client) */}
      <ScrollManager />

      {/* 📈 Structured Data untuk SEO */}
      <Script
        id="jsonld-seo"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        strategy="afterInteractive"
      />

      {/* 🧭 Hero Section */}
      <section className="w-full border-b bg-gradient-to-b from-emerald-50 via-background to-muted/30 dark:from-emerald-900/10 dark:via-background dark:to-muted/20 transition-colors">
        <HeroSection />
      </section>

      {/* 📊 Kalkulator Wizard */}
      <section
        id="calculator"
        className="w-full mx-auto px-4 md:px-8 py-20 max-w-screen-2xl"
      >
        <WizardPerhitungan />
      </section>
    </main>
  );
}
