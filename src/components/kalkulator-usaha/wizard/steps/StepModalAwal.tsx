"use client";

import * as React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { EditorArray } from "@/components/kalkulator-usaha/editorarray"; // tetap pakai punyamu
import { BarisRingkasan } from "@/components/kalkulator-usaha/barisringkasan"; // tetap pakai punyamu
import { formatRupiah } from "@/lib/idr";

export function StepModalAwal({
  form,
  totalModal,
}: {
  form: any;
  totalModal: number;
}) {
  return (
    <Card className="border-dashed mt-4 space-y-4">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">💼 Modal Awal (Peralatan)</CardTitle>
        <CardDescription>
          Tambahkan semua alat yang perlu dibeli sebelum mulai.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <EditorArray
          form={form}
          title="Modal Awal (Peralatan)"
          subtitle="Tambahkan semua alat yang perlu dibeli sebelum mulai."
          headers={["Nama Barang", "Harga (Rp)"]}
          name="capitalItems"
          numberKey="price"
        />
        <BarisRingkasan
          label="Total Modal Awal"
          value={formatRupiah(totalModal)}
        />
      </CardContent>
    </Card>
  );
}
