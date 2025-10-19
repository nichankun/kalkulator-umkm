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

export function StepOpex({
  form,
  biayaOpexBulanan,
}: {
  form: FormLike;
  biayaOpexBulanan: number;
}) {
  return (
    <Card className="mx-auto mt-4 w-full max-w-screen-md lg:max-w-4xl rounded-2xl p-4 sm:p-6 shadow-sm">
      <CardHeader className="pb-2 sm:pb-4">
        <CardTitle className="text-lg sm:text-2xl font-semibold text-pretty">
          Biaya Operasional Bulanan
        </CardTitle>
        <CardDescription className="text-sm sm:text-base text-foreground/80 leading-relaxed text-balance">
          Masukkan semua pengeluaran rutin bulanan yang dibutuhkan agar
          operasional usahamu tetap berjalan lancar dan stabil.
        </CardDescription>
      </CardHeader>

      <CardContent className="min-w-0 overflow-hidden space-y-8">
        <EditorArray
          form={form}
          title="Daftar Biaya Operasional"
          subtitle="Contoh: gas, listrik, transportasi, sewa tempat, gaji karyawan, kuota internet, dan lainnya."
          headers={["Jenis Biaya", "Biaya (Rp) / Bulan"]}
          name="opexItems"
          numberKey="price"
        />

        <div className="space-y-3">
          <BarisRingkasan
            label="Total Biaya Operasional per Bulan"
            value={formatRupiah(biayaOpexBulanan)}
          />
          <p className="text-xs sm:text-sm text-primary leading-relaxed font-semibold">
            💡 Tips: Cantumkan semua biaya tetap maupun variabel agar hasil
            perhitungan lebih akurat — termasuk biaya kecil seperti kuota
            internet atau air galon.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
