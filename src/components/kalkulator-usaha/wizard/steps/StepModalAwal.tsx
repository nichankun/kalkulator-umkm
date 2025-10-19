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
          Masukkan alat & perlengkapan yang dibeli sebelum mulai.
        </CardDescription>
      </CardHeader>

      <CardContent className="min-w-0 overflow-hidden space-y-8">
        <EditorArray
          form={form}
          title="Daftar Modal Awal"
          subtitle="Tambahkan semua peralatan/perlengkapan penting."
          headers={["Nama Barang", "Harga (Rp)"]}
          name="capitalItems"
          numberKey="price"
        />

        <div className="space-y-3">
          <BarisRingkasan
            label="Total Modal Awal yang Dibutuhkan"
            value={formatRupiah(totalModal)}
          />
          <p className="text-xs sm:text-sm text-primary leading-relaxed font-semibold">
            💡 Sertakan mesin, peralatan produksi, etalase, dll. agar akurat.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
