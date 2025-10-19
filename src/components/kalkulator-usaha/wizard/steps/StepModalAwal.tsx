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
    <Card className="mx-auto mt-4 w-full max-w-screen-md lg:max-w-4xl rounded-2xl p-5 md:p-6 shadow-sm">
      <CardHeader className="pb-3 md:pb-4">
        <CardTitle className="text-xl md:text-2xl font-semibold tracking-tight">
          Modal Awal
        </CardTitle>
        <CardDescription className="text-sm md:text-base text-muted-foreground">
          Catat alat/perlengkapan yang dibeli sebelum mulai.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6 md:space-y-8">
        <EditorArray
          form={form}
          title="Daftar Modal"
          subtitle="Contoh: mesin, etalase, timbangan, peralatan."
          headers={["Nama Barang", "Harga (Rp)"]}
          name="capitalItems"
          numberKey="price"
        />

        <div className="space-y-2">
          <BarisRingkasan
            label="Total Modal"
            value={formatRupiah(totalModal)}
          />
          <p className="text-sm text-muted-foreground">
            Pastikan semua kebutuhan utama sudah masuk.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
