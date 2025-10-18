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

export function StepModalAwal({
  form,
  totalModal,
}: {
  form: FormLike;
  totalModal: number;
}) {
  return (
    <Card className="border-dashed mt-4 space-y-6 shadow-sm sm:rounded-2xl">
      <CardHeader className="pb-1">
        <CardTitle className="text-lg sm:text-xl font-semibold flex items-center gap-2">
          💼 Modal Awal Usaha
        </CardTitle>
        <CardDescription className="text-base text-muted-foreground leading-relaxed">
          Masukkan semua alat dan perlengkapan yang perlu kamu beli sebelum
          usaha dimulai. Data ini membantu menghitung total kebutuhan modal awal
          💡
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-8">
        {/* Input daftar modal */}
        <EditorArray
          form={form as any}
          title="Daftar Modal Awal"
          subtitle="Tambahkan semua peralatan atau perlengkapan yang harus dibeli di awal."
          headers={["Nama Barang", "Harga (Rp)"]}
          name="capitalItems"
          numberKey="price"
        />

        {/* Ringkasan total modal */}
        <div className="mt-4">
          <BarisRingkasan
            label="💰 Total Modal Awal yang Dibutuhkan"
            value={formatRupiah(totalModal)}
          />
          <p className="text-sm sm:text-base text-muted-foreground mt-2 leading-relaxed">
            ✨ Tips: Sertakan semua kebutuhan penting seperti mesin, peralatan
            masak, etalase, atau perlengkapan lain agar perhitungan modal lebih
            akurat.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
