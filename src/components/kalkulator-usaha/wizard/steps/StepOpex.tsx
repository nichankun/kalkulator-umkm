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
    <Card className="border-dashed mt-4 space-y-6 shadow-sm sm:rounded-2xl">
      <CardHeader className="pb-1">
        <CardTitle className="text-lg sm:text-xl font-semibold flex items-center gap-2">
          ⚙️ Biaya Operasional Bulanan
        </CardTitle>
        <CardDescription className="text-base text-muted-foreground leading-relaxed">
          Masukkan semua pengeluaran rutin yang harus dibayar setiap bulan agar
          usahamu tetap berjalan lancar 💡
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-8">
        {/* Daftar Opex */}
        <EditorArray
          form={form as any}
          title="Daftar Biaya Operasional"
          subtitle="Contoh: gas, listrik, transportasi, sewa tempat, kuota internet, gaji karyawan, dan lainnya."
          headers={["Jenis Biaya", "Biaya (Rp) / Bulan"]}
          name="opexItems"
          numberKey="price"
        />

        {/* Ringkasan total */}
        <div className="mt-4">
          <BarisRingkasan
            label="📆 Total Biaya Operasional per Bulan"
            value={formatRupiah(biayaOpexBulanan)}
          />
          <p className="text-sm sm:text-base text-muted-foreground mt-2 leading-relaxed">
            ✨ Tips: Tulis semua biaya tetap maupun variabel agar perhitungan
            usaha lebih akurat. Termasuk biaya kecil seperti kuota internet atau
            air galon.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
