"use client";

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
  FieldDescription,
} from "@/components/ui/field";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider,
} from "@/components/ui/tooltip";
import { EditorArray } from "@/components/kalkulator-usaha/editorarray";
import { BarisRingkasan } from "@/components/kalkulator-usaha/barisringkasan";
import { formatRupiah } from "@/lib/idr";
import type { FormLike, FieldApiLike } from "@/types/form";

const formatAngka = (val: string | number | undefined) => {
  if (val === undefined || val === null || val === "") return "";
  const raw = String(val).replace(/\./g, "").replace(/[^\d]/g, "");
  return raw ? new Intl.NumberFormat("id-ID").format(Number(raw)) : "";
};

export function StepHpp({
  form,
  totalHppPerBatch,
  hppPerUnit,
}: {
  form: FormLike;
  totalHppPerBatch: number;
  hppPerUnit: number;
}) {
  const [displayValue, setDisplayValue] = React.useState<string>("");

  return (
    <Card className="mx-auto mt-4 w-full max-w-screen-md lg:max-w-4xl rounded-2xl p-4 sm:p-6 shadow-sm">
      <CardHeader className="pb-2 sm:pb-4">
        <CardTitle className="text-lg sm:text-2xl font-semibold text-pretty">
          Hitung Biaya Produksi (HPP)
        </CardTitle>
        <CardDescription className="text-sm sm:text-base text-foreground/80 leading-relaxed text-balance">
          Masukkan seluruh biaya bahan baku, kemasan, dan jumlah hasil produksi
          dalam satu{" "}
          <span className="text-primary font-semibold">
            batch (sekumpulan produk)
          </span>{" "}
          untuk menghitung{" "}
          <span className="text-primary font-bold">HPP per unit</span>.{" "}
          <span className="text-accent-foreground">
            Jika <strong>batch</strong> adalah sekumpulan produk, maka{" "}
            <strong>unit</strong> adalah produk itu sendiri.
          </span>
        </CardDescription>
      </CardHeader>

      <CardContent className="min-w-0 overflow-hidden space-y-8">
        {/* 🧪 Input Biaya Per Batch */}
        <EditorArray
          form={form}
          title="Biaya Produksi per Batch"
          subtitle="Masukkan semua komponen biaya seperti bahan baku dan kemasan."
          headers={["Komponen", "Biaya (Rp)"]}
          name="hppItems"
          numberKey="cost"
        />

        {/* 📦 Jumlah Produk */}
        <div className="rounded-2xl border bg-muted/20 p-4 sm:p-6">
          <TooltipProvider delayDuration={150}>
            <FieldGroup>
              <form.Field name="outputPerBatch">
                {(field: FieldApiLike<number | undefined>) => {
                  const isInvalid = Boolean(field.state.meta?.errors?.length);
                  const rawValue = field.state.value;
                  const currentDisplayValue =
                    displayValue || formatAngka(rawValue);
                  const hintId = "outputPerBatch-hint";

                  return (
                    <Field
                      data-invalid={isInvalid}
                      className="flex flex-col gap-2 min-w-0"
                    >
                      <div className="flex items-center justify-between">
                        <FieldLabel
                          htmlFor="outputPerBatch"
                          className="text-sm sm:text-base font-medium"
                        >
                          Jumlah produk dari 1 batch
                        </FieldLabel>

                        <Tooltip>
                          <TooltipTrigger asChild>
                            <button
                              type="button"
                              aria-describedby={hintId}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              <Info className="h-4 w-4 text-muted-foreground" />
                              <span className="sr-only">
                                Bantuan jumlah produk
                              </span>
                            </button>
                          </TooltipTrigger>
                          <TooltipContent
                            side="top"
                            className="max-w-[240px] text-xs sm:text-sm leading-relaxed"
                          >
                            <p id={hintId}>
                              Berapa banyak unit produk yang dihasilkan dari
                              satu kali proses produksi (1 batch).
                            </p>
                          </TooltipContent>
                        </Tooltip>
                      </div>

                      <Input
                        id="outputPerBatch"
                        type="text"
                        inputMode="numeric"
                        placeholder="Contoh: 100"
                        className="h-10 sm:h-11 text-right text-base sm:text-lg rounded-lg"
                        value={currentDisplayValue}
                        aria-invalid={isInvalid || undefined}
                        onChange={(e) => {
                          const display = e.currentTarget.value;
                          const raw = display
                            .replace(/\./g, "")
                            .replace(/[^\d]/g, "");
                          const num = raw ? Number(raw) : undefined;
                          field.handleChange(num);
                          setDisplayValue(formatAngka(display));
                        }}
                        onBlur={() => {
                          const raw = currentDisplayValue
                            .replace(/\./g, "")
                            .replace(/[^\d]/g, "");
                          const num = raw ? Number(raw) : undefined;
                          field.handleChange(num);
                          setDisplayValue(formatAngka(raw));
                          field.handleBlur?.();
                        }}
                      />

                      <FieldDescription className="text-xs sm:text-sm text-primary font-semibold leading-relaxed">
                        Contoh: jika bahan dalam satu <strong>batch</strong>{" "}
                        menghasilkan <strong>100 unit produk</strong>, tuliskan{" "}
                        <strong>100</strong> di sini.
                      </FieldDescription>

                      {isInvalid && (
                        <FieldError
                          errors={
                            field.state.meta?.errors?.map((m) => ({
                              message: m,
                            })) ?? []
                          }
                        />
                      )}
                    </Field>
                  );
                }}
              </form.Field>
            </FieldGroup>
          </TooltipProvider>
        </div>

        {/* 📊 Ringkasan HPP */}
        <div className="space-y-3">
          <BarisRingkasan
            label="Total Biaya Produksi per Batch"
            value={formatRupiah(totalHppPerBatch)}
          />
          <BarisRingkasan
            label="Biaya Produksi per Unit"
            value={formatRupiah(hppPerUnit)}
          />
        </div>
      </CardContent>
    </Card>
  );
}
