"use client";

import * as React from "react";
import { EditorArray } from "../../editorarray";
import { BarisRingkasan } from "../../barisringkasan";
import { formatRupiah } from "@/lib/idr";
import type { FormLike } from "@/types/form";

/**
 * UI remake: tanpa <Card>.
 */
export function StepOpex({
  form,
  biayaOpexBulanan,
}: {
  form: FormLike;
  biayaOpexBulanan: number;
}) {
  return (
    <section className="mx-auto mt-4 w-full max-w-screen-md lg:max-w-4xl px-4">
      <header className="space-y-1 mb-4">
        <h2 className="text-xl md:text-2xl font-semibold tracking-tight">
          Biaya Bulanan
        </h2>
        <p className="text-sm md:text-base text-muted-foreground">
          Biaya usaha per bulan.
        </p>
      </header>

      <div className="space-y-6 md:space-y-8">
        <EditorArray
          form={form}
          title="Daftar Biaya"
          subtitle="Contoh: sewa, listrik, gaji, internet, transport."
          headers={["Jenis Biaya", "Biaya (Rp) / Bulan"]}
          name="opexItems"
          numberKey="price"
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
