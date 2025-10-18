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

type FieldComponent = <V>(props: {
  name: string;
  children: (field: any) => React.ReactNode;
}) => React.ReactElement;

type FormLike = { Field: FieldComponent };

export function StepOpex({
  form,
  biayaOpexBulanan,
}: {
  form: FormLike;
  biayaOpexBulanan: number;
}) {
  return (
    <Card className="mt-4 shadow-sm sm:rounded-2xl">
      <CardHeader className="pb-1">
        <CardTitle className="text-lg sm:text-xl font-semibold">
          Biaya Operasional Bulanan
        </CardTitle>
        <CardDescription className="text-base text-muted-foreground leading-relaxed">
          Masukkan semua pengeluaran rutin bulanan yang dibutuhkan agar
          operasional usahamu tetap berjalan lancar dan stabil.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-8">
        {/* Input daftar biaya operasional */}
        <EditorArray
          form={form as any}
          title="Daftar Biaya Operasional"
          subtitle="Contoh: gas, listrik, transportasi, sewa tempat, gaji karyawan, kuota internet, dan lainnya."
          headers={["Jenis Biaya", "Biaya (Rp) / Bulan"]}
          name="opexItems"
          numberKey="price"
        />

        {/* Ringkasan total OPEX */}
        <div className="space-y-3">
          <BarisRingkasan
            label="Total Biaya Operasional per Bulan"
            value={formatRupiah(biayaOpexBulanan)}
          />
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Tips: Cantumkan semua biaya tetap maupun variabel agar hasil
            perhitungan lebih akurat — termasuk biaya kecil seperti kuota
            internet atau air galon.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
