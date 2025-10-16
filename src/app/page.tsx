"use client";

import { HeroSection } from "@/components/kalkulator-usaha/herosection";
import { WizardPerhitungan } from "@/components/kalkulator-usaha/wizard/semua-perhitungan";
import { Separator } from "@/components/ui/separator";

export default function Page() {
  return (
    <main className="mx-auto max-w-6xl p-4 md:p-8">
      <HeroSection />
      <Separator className="my-6" />
      <WizardPerhitungan />
      <footer className="mt-10 text-center text-xs text-muted-foreground print:hidden">
        Dibuat dengan ❤️ untuk UMKM Indonesia – Kalkulator Usaha Pemula
      </footer>
    </main>
  );
}
