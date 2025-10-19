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
import type { FormLike } from "@/types/form";

export function StepModalAwal({
  form,
  totalModal,
}: {
  form: FormLike;
  totalModal: number;
}) {
  return (
    <Card className="mx-auto mt-4 w-full max-w-screen-md lg:max-w-4xl rounded-2xl p-4 sm:p-6 shadow-sm">
      <CardHeader className="pb-2 sm:pb-4">
        <CardTitle className="text-lg sm:text-2xl font-semibold text-pretty">
          Modal Awal Usaha
        </CardTitle>
        <CardDescription className="text-sm sm:text-base text-foreground/80 leading-relaxed text-balance">
          Masukkan seluruh alat dan perlengkapan yang perlu dibeli sebelum usaha
          dimulai. Ini membantu menghitung total kebutuhan modal awal secara
          akurat.
        </CardDescription>
      </CardHeader>

      <CardContent className="min-w-0 overflow-hidden space-y-8">
        {/* 🛠️ Input daftar modal */}
        <EditorArray
          form={form}
          title="Daftar Modal Awal"
          subtitle="Tambahkan semua peralatan atau perlengkapan yang harus dibeli sebelum usaha berjalan."
          headers={["Nama Barang", "Harga (Rp)"]}
          name="capitalItems"
          numberKey="price"
        />

        {/* 📊 Ringkasan modal */}
        <div className="space-y-3">
          <BarisRingkasan
            label="Total Modal Awal yang Dibutuhkan"
            value={formatRupiah(totalModal)}
          />
          <p className="text-xs sm:text-sm text-primary leading-relaxed font-semibold">
            💡 Tips: Sertakan semua kebutuhan penting seperti mesin, peralatan
            produksi, etalase, atau perlengkapan lain agar perhitungan modal
            lebih akurat.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
