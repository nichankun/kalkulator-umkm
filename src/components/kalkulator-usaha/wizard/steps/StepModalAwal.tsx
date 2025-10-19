"use client";

import * as React from "react";
import { EditorArray } from "../../editorarray";
import { BarisRingkasan } from "../../barisringkasan";
import { formatRupiah } from "@/lib/idr";
import type { FormLike } from "@/types/form";

/**
 * UI remake: tanpa <Card>.
 */
export function StepModalAwal({
  form,
  totalModal,
}: {
  form: FormLike;
  totalModal: number;
}) {
  return (
    <section className="mx-auto mt-4 w-full max-w-screen-md lg:max-w-4xl px-4">
      <header className="space-y-1 mb-4">
        <h2 className="text-xl md:text-2xl font-semibold tracking-tight">
          Modal Awal
        </h2>
        <p className="text-sm md:text-base text-muted-foreground">
          Catat alat/perlengkapan yang dibeli sebelum mulai.
        </p>
      </header>

      <div className="space-y-6 md:space-y-8">
        <EditorArray
          form={form}
          title="Daftar Modal"
          subtitle="Contoh: mesin, etalase, timbangan, peralatan."
          headers={["Nama Barang", "Harga (Rp)"]}
          name="capitalItems"
          numberKey="price"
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
