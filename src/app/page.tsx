import { HeroSection } from "@/components/kalkulator-usaha/herosection";
import { WizardPerhitungan } from "@/components/kalkulator-usaha/wizard/semua-perhitungan";
import Script from "next/script";

export default function Page() {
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
    <main className="min-h-screen bg-background flex flex-col">
      {/* 🧠 Schema.org JSON-LD */}
      <Script
        id="jsonld-seo"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 🌟 Hero Section */}
      <section className="w-full border-b bg-gradient-to-b from-muted/20 to-background py-12 sm:py-16 px-4">
        <div className="max-w-5xl xl:max-w-6xl mx-auto text-center">
          <HeroSection />
        </div>
      </section>

      {/* 📊 Kalkulator Wizard */}
      <section
        id="kalkulator"
        className="max-w-[1400px] mx-auto px-4 md:px-8 py-12 sm:py-16 w-full"
      >
        <WizardPerhitungan />
      </section>
    </main>
  );
}
