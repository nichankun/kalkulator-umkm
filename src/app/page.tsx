"use client";

import { HeroSection } from "@/components/kalkulator-usaha/herosection";
import { WizardPerhitungan } from "@/components/kalkulator-usaha/wizard/semua-perhitungan";

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      {/* 🌟 Hero Section */}
      <section className="w-full border-b bg-gradient-to-b from-muted/20 to-background py-12 sm:py-8 px-4">
        <div className="max-w-5xl xl:max-w-6xl mx-auto text-center">
          <HeroSection />
        </div>
      </section>

      {/* 📊 Kalkulator Wizard */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-16 py-12">
        <WizardPerhitungan />
      </section>
    </main>
  );
}
