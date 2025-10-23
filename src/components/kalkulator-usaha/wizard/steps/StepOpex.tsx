// src/components/kalkulator-usaha/wizard/StepOpex.tsx
"use client";

import * as React from "react";
import { EditorArray } from "../../editorarray";
import { BarisRingkasan } from "../../barisringkasan";
import { formatRupiah } from "@/lib/idr";
import type { FormLike } from "@/types/form";

export function StepOpex({
  form,
  biayaOpexBulanan,
}: {
  form: FormLike;
  biayaOpexBulanan: number;
}) {
  return (
    <section className="mx-auto mt-4 w-full max-w-screen-md lg:max-w-4xl px-4">
      <div className="space-y-6 md:space-y-8">
        <EditorArray
          form={form}
          title="Daftar Biaya"
          subtitle="Contoh: sewa, listrik, gaji, internet, transport."
          headers={["Jenis Biaya", "Biaya (Rp) / Bulan"]}
          name="opexItems"
          numberKey="price"
          placeholderName="Contoh: biaya listrik, air"
          placeholderValue="Contoh 100.000"
        />

        <div className="space-y-2">
          <BarisRingkasan
            label="Total Biaya Bulanan"
            value={formatRupiah(biayaOpexBulanan)}
          />
          <p className="text-sm text-muted-foreground">
            Termasuk biaya kecil-kecil.
          </p>
        </div>
      </div>
    </section>
  );
}
