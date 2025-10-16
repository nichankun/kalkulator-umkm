"use client";

import * as React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { EditorArray } from "@/components/kalkulator-usaha/editorarray"; // tetap
import { BarisRingkasan } from "@/components/kalkulator-usaha/barisringkasan"; // tetap
import { formatRupiah } from "@/lib/idr";

export function StepHpp({
  form,
  totalHppPerBatch,
  hppPerUnit,
}: {
  form: any;
  totalHppPerBatch: number;
  hppPerUnit: number;
}) {
  return (
    <Card className="border-dashed mt-4 space-y-4">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">
          🧪 Biaya Produksi per Batch (HPP)
        </CardTitle>
        <CardDescription>Masukkan bahan baku, kemasan, dll.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <EditorArray
          form={form}
          title="Biaya Produksi per Batch (HPP)"
          subtitle="Masukkan bahan baku, kemasan, dll."
          headers={["Komponen", "Biaya (Rp)"]}
          name="hppItems"
          numberKey="cost"
        />
        <BarisRingkasan
          label="Total HPP / Batch"
          value={formatRupiah(totalHppPerBatch)}
        />
        <BarisRingkasan label="HPP / Unit" value={formatRupiah(hppPerUnit)} />
      </CardContent>
    </Card>
  );
}
