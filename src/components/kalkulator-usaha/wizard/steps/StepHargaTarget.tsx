"use client";

// Disable ESLint untuk baris spesifik jika diperlukan
/* eslint-disable @typescript-eslint/no-explicit-any */

import * as React from "react";
import { Info } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
} from "@/components/ui/field";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Petunjuk } from "@/components/kalkulator-usaha/petunjuk";

// util: format tampilan ribuan saat ketik (tanpa mengubah number di form)
const formatDisplay = (val: string) => {
  const raw = val.replace(/\./g, "").replace(/[^\d]/g, "");
  if (!raw) return "";
  return Number(raw).toLocaleString("id-ID");
};

export function StepHargaTarget({ form }: { form: any }) {
  return (
    <Card className="border-dashed mt-4 space-y-4">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">📈 Harga & Target</CardTitle>
        <CardDescription>
          Isi harga jual dan target penjualanmu.
        </CardDescription>
      </CardHeader>

      <CardContent className="grid gap-4 md:grid-cols-3">
        {(["price", "targetPerDay", "daysPerMonth"] as const).map(
          (fieldName) => (
            <FieldGroup key={fieldName}>
              <form.Field name={fieldName}>
                {(field: any) => {
                  // Ganti dengan any dan disable ESLint sementara
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;

                  const current = field.state.value;
                  const valueAsString =
                    current === undefined || current === null
                      ? ""
                      : String(current); // Perbaiki sintaks di sini

                  const label =
                    fieldName === "price"
                      ? "Harga Jual (Rp)"
                      : fieldName === "targetPerDay"
                      ? "Target per Hari (unit)"
                      : "Hari Jual / Bulan";

                  const tip =
                    fieldName === "price"
                      ? "Harga jual per unit produk."
                      : fieldName === "targetPerDay"
                      ? "Rata-rata penjualan per hari."
                      : "Jumlah hari berjualan dalam sebulan.";

                  return (
                    <Field data-invalid={isInvalid}>
                      <div className="flex items-center gap-2">
                        <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <button
                              type="button"
                              aria-label={`Bantuan ${label}`}
                              className="inline-flex"
                            >
                              <Info className="h-4 w-4 text-muted-foreground" />
                            </button>
                          </TooltipTrigger>
                          <TooltipContent side="top">
                            <p>{tip}</p>
                          </TooltipContent>
                        </Tooltip>
                      </div>

                      <Input
                        id={field.name}
                        type="text"
                        inputMode="numeric"
                        value={
                          valueAsString
                            ? Number(valueAsString).toLocaleString("id-ID")
                            : ""
                        }
                        onChange={(e) => {
                          const display = e.currentTarget.value;
                          const raw = display
                            .replace(/\./g, "")
                            .replace(/[^\d]/g, "");
                          const num = raw
                            ? Number(raw)
                            : (undefined as unknown as number);
                          field.handleChange(
                            Number.isFinite(num)
                              ? num
                              : (undefined as unknown as number)
                          );
                          e.currentTarget.value = formatDisplay(display); // Pastikan formatDisplay dipanggil benar
                        }}
                        onBlur={field.handleBlur}
                        aria-invalid={isInvalid}
                      />

                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              </form.Field>
            </FieldGroup>
          )
        )}

        <div className="md:col-span-3">
          <Petunjuk>
            Coba ubah 10–20% untuk melihat sensitivitas harga 😉
          </Petunjuk>
        </div>
      </CardContent>
    </Card>
  );
}

/* eslint-enable @typescript-eslint/no-explicit-any */
