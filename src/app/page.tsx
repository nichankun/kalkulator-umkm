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
    <main className="min-h-screen flex flex-col bg-background overflow-x-hidden">
      {/* 🌀 Kelola scroll state (client) */}
      <ScrollManager />

      {/* 📈 Structured Data untuk SEO */}
      <Script
        id="jsonld-seo"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 🧭 Hero Section */}
      <section className="w-full border-b bg-background">
        <div className="mx-auto max-w-screen-xl">
          <HeroSection />
        </div>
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
