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

export function StepOpex({
  form,
  biayaOpexBulanan,
}: {
  form: FormLike;
  biayaOpexBulanan: number;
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
          Biaya Operasional Bulanan
        </CardTitle>
        <CardDescription
          className={`${
            isMobile ? "text-sm" : "text-base"
          } text-foreground/80 leading-relaxed`}
        >
          Masukkan semua pengeluaran rutin bulanan yang dibutuhkan agar
          operasional usahamu tetap berjalan lancar dan stabil.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-8">
        {/* 📦 Input daftar biaya operasional */}
        <EditorArray
          form={form}
          title="Daftar Biaya Operasional"
          subtitle="Contoh: gas, listrik, transportasi, sewa tempat, gaji karyawan, kuota internet, dan lainnya."
          headers={["Jenis Biaya", "Biaya (Rp) / Bulan"]}
          name="opexItems"
          numberKey="price"
        />

        {/* 📊 Ringkasan total OPEX */}
        <div className="space-y-3">
          <BarisRingkasan
            label="Total Biaya Operasional per Bulan"
            value={formatRupiah(biayaOpexBulanan)}
          />
          <p
            className={`${
              isMobile ? "text-xs" : "text-sm sm:text-base"
            } text-primary leading-relaxed font-semibold`}
          >
            💡 Tips: Cantumkan semua biaya tetap maupun variabel agar hasil
            perhitungan lebih akurat — termasuk biaya kecil seperti kuota
            internet atau air galon.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
