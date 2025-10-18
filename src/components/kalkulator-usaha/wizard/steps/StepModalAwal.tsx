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
import { useIsMobile } from "@/hooks/use-mobile";

export function StepModalAwal({
  form,
  totalModal,
}: {
  form: FormLike;
  totalModal: number;
}) {
  const isMobile = useIsMobile();

  return (
    <Card
      className={`mt-4 shadow-sm transition-all ${
        isMobile ? "mx-2 rounded-xl p-4" : "mx-auto max-w-4xl rounded-2xl p-6"
      }`}
    >
      <CardHeader className={`${isMobile ? "pb-2" : "pb-4"}`}>
        <CardTitle
          className={`${isMobile ? "text-lg" : "text-2xl"} font-semibold`}
        >
          Modal Awal Usaha
        </CardTitle>
        <CardDescription
          className={`${
            isMobile ? "text-sm" : "text-base"
          } text-foreground/80 leading-relaxed`}
        >
          Masukkan seluruh alat dan perlengkapan yang perlu dibeli sebelum usaha
          dimulai. Data ini akan membantu menghitung total kebutuhan modal awal
          secara akurat.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-8">
        {/* 🧰 Input daftar modal awal */}
        <EditorArray
          form={form}
          title="Daftar Modal Awal"
          subtitle="Tambahkan semua peralatan atau perlengkapan yang harus dibeli sebelum usaha berjalan."
          headers={["Nama Barang", "Harga (Rp)"]}
          name="capitalItems"
          numberKey="price"
        />

        {/* 📊 Ringkasan total modal */}
        <div className="space-y-3">
          <BarisRingkasan
            label="Total Modal Awal yang Dibutuhkan"
            value={formatRupiah(totalModal)}
          />
          <p
            className={`${
              isMobile ? "text-xs" : "text-sm sm:text-base"
            } text-primary leading-relaxed font-semibold`}
          >
            💡 Tips: Sertakan semua kebutuhan penting seperti mesin, peralatan
            produksi, etalase, atau perlengkapan lain agar perhitungan modal
            lebih akurat.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
