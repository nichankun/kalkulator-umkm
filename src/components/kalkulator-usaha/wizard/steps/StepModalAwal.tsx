// src/components/kalkulator-usaha/wizard/StepModalAwal.tsx
"use client";

import * as React from "react";
import { EditorArray } from "../../editorarray";
import { BarisRingkasan } from "../../barisringkasan";
import { formatRupiah } from "@/lib/idr";
import type { FormLike } from "@/types/form";

export function StepModalAwal({
  form,
  totalModal,
}: {
  form: FormLike;
  totalModal: number;
}) {
  return (
    <section className="mx-auto mt-4 w-full max-w-screen-md lg:max-w-4xl px-4">
      <div className="space-y-6 md:space-y-8">
        <EditorArray
          form={form}
          title="Daftar Modal"
          subtitle="Contoh: mesin, etalase, timbangan, peralatan."
          headers={["Nama Barang", "Harga (Rp)"]}
          name="capitalItems"
          numberKey="price"
          placeholderName="Contoh: Mesin press, etalase, timbangan"
          placeholderValue="Contoh: 10.000.000"
        />

        <div className="space-y-2">
          <BarisRingkasan
            label="Total Modal"
            value={formatRupiah(totalModal)}
          />
          <p className="text-sm text-muted-foreground">
            Pastikan semua kebutuhan utama sudah masuk.
          </p>
        </div>
      </div>
    </section>
  );
}
