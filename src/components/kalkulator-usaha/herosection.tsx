"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calculator, Printer } from "lucide-react";

export function HeroSection() {
  const cetakPDF = () => window.print();

  return (
    <section className="mb-6 md:mb-10 text-center">
      <Badge className="mb-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-sm">
        Beta • Gratis selamanya
      </Badge>
      <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
        Punya Ide Usaha? Jangan Cuma Mimpi —{" "}
        <span className="underline decoration-dashed">Hitung Potensinya</span>!
      </h1>
      <p className="mt-3 text-muted-foreground md:text-lg">
        Kalkulator simpel ini bantu kamu melihat <b>modal</b>, <b>harga jual</b>
        , dan <b>keuntungan</b> — kurang dari 5 menit.
      </p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
        <Button
          size="lg"
          className="w-full sm:w-auto"
          onClick={() =>
            document
              .getElementById("wizard")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          <Calculator className="mr-2 h-5 w-5" /> MULAI HITUNG SEKARANG
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="w-full sm:w-auto"
          onClick={cetakPDF}
        >
          <Printer className="mr-2 h-5 w-5" /> Cetak / PDF
        </Button>
      </div>
    </section>
  );
}
