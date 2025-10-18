"use client";

import * as React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { EditorArray } from "@/components/kalkulator-usaha/editorarray";
import { BarisRingkasan } from "@/components/kalkulator-usaha/barisringkasan";
import { formatRupiah } from "@/lib/idr";

// ✅ Gunakan tipe global
import type { FormLike } from "@/types/form";

export function StepModalAwal({
  form,
  totalModal,
}: {
  form: FormLike;
  totalModal: number;
}) {
  return (
    <Card className="mt-4 shadow-sm sm:rounded-2xl">
      <CardHeader className="pb-1">
        <CardTitle className="text-lg sm:text-xl font-semibold">
          Modal Awal Usaha
        </CardTitle>
        <CardDescription className="text-base text-foreground leading-relaxed font-medium">
          Masukkan seluruh alat dan perlengkapan yang perlu dibeli sebelum usaha
          dimulai. Data ini akan membantu menghitung total kebutuhan modal awal
          secara akurat.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-8">
        {/* Input daftar modal awal */}
        <EditorArray
          form={form}
          title="Daftar Modal Awal"
          subtitle="Tambahkan semua peralatan atau perlengkapan yang harus dibeli sebelum usaha berjalan."
          headers={["Nama Barang", "Harga (Rp)"]}
          name="capitalItems"
          numberKey="price"
        />

        {/* Ringkasan total modal */}
        <div className="space-y-3">
          <BarisRingkasan
            label="Total Modal Awal yang Dibutuhkan"
            value={formatRupiah(totalModal)}
          />
          <p className="text-sm sm:text-base text-primary leading-relaxed font-semibold">
            Tips: Sertakan semua kebutuhan penting seperti mesin, peralatan
            produksi, etalase, atau perlengkapan lain agar perhitungan modal
            lebih akurat.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
