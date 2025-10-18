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
    <Card className="border-dashed mt-4 space-y-4">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">
          ⚙️ Biaya Operasional Bulanan
        </CardTitle>
        <CardDescription>
          Contoh: gas, listrik, transportasi, sewa, kuota internet.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <EditorArray
          form={form as any}
          title="Biaya Operasional Bulanan"
          subtitle="Contoh: gas, listrik, transportasi, sewa, kuota internet."
          headers={["Jenis Biaya", "Biaya (Rp) / bulan"]}
          name="opexItems"
          numberKey="price"
        />
        <BarisRingkasan
          label="Total Opex / Bulan"
          value={formatRupiah(biayaOpexBulanan)}
        />
      </CardContent>
    </Card>
  );
}
