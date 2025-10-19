"use client";

import * as React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { EditorArray } from "../../editorarray";
import { BarisRingkasan } from "../../barisringkasan";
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
    <Card className="mx-auto mt-4 w-full max-w-screen-md lg:max-w-4xl rounded-2xl p-5 md:p-6 shadow-sm">
      <CardHeader className="pb-3 md:pb-4">
        <CardTitle className="text-xl md:text-2xl font-semibold tracking-tight">
          Biaya Bulanan
        </CardTitle>
        <CardDescription className="text-sm md:text-base text-muted-foreground">
          Pengeluaran rutin per bulan.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6 md:space-y-8">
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
      </CardContent>
    </Card>
  );
}
