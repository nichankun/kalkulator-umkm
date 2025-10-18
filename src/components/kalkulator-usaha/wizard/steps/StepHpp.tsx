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
} from "@/components/ui/tooltip";
import { EditorArray } from "@/components/kalkulator-usaha/editorarray";
import { BarisRingkasan } from "@/components/kalkulator-usaha/barisringkasan";
import { formatRupiah } from "@/lib/idr";

const formatDisplay = (val: string | number | undefined) => {
  if (val === undefined || val === null || val === "") return "";
  const raw = String(val).replace(/\./g, "").replace(/[^\d]/g, "");
  return raw ? Number(raw).toLocaleString("id-ID") : "";
};

type FieldState<V> = {
  value: V;
  meta?: { errors?: string[]; isTouched?: boolean; isValid?: boolean };
};

type FieldApiLike<V> = {
  state: FieldState<V>;
  handleChange: (value: V) => void;
  handleBlur?: () => void;
};

type FieldComponent = <V>(props: {
  name: string;
  children: (field: FieldApiLike<V>) => React.ReactNode;
}) => React.ReactElement;

type FormLike = { Field: FieldComponent };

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
    <Card className="border-dashed mt-4 space-y-6 shadow-sm sm:rounded-2xl">
      <CardHeader className="pb-1">
        <CardTitle className="text-lg sm:text-xl font-semibold flex items-center gap-2">
          🧪 Hitung Biaya Produksi (HPP)
        </CardTitle>
        <CardDescription className="text-base text-muted-foreground">
          Masukkan semua biaya bahan baku, kemasan, dan jumlah hasil produksi
          dalam satu batch. Ini akan membantu menghitung <strong>HPP</strong>{" "}
          per unit produk kamu.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-8">
        {/* Input list bahan & biaya */}
        <EditorArray
          form={form as any}
          title="Biaya Produksi per Batch"
          subtitle="Masukkan semua komponen biaya (bahan baku, kemasan, dll)."
          headers={["Komponen", "Biaya (Rp)"]}
          name="hppItems"
          numberKey="cost"
        />

        {/* Input jumlah output */}
        <div className="rounded-2xl border bg-muted/20 p-4 sm:p-6">
          <FieldGroup>
            <form.Field name="outputPerBatch">
              {(field: FieldApiLike<number | undefined>) => {
                const isInvalid = Boolean(field.state.meta?.errors?.length);
                const rawValue = field.state.value;
                const currentDisplayValue =
                  displayValue || formatDisplay(rawValue);

                return (
                  <Field
                    data-invalid={isInvalid}
                    className="flex flex-col gap-2 sm:gap-3"
                  >
                    <div className="flex items-center justify-between">
                      <FieldLabel
                        htmlFor="outputPerBatch"
                        className="font-medium text-sm sm:text-base"
                      >
                        Jumlah produk dari 1 batch
                      </FieldLabel>

                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            type="button"
                            aria-label="Bantuan output per batch"
                            className="inline-flex items-center justify-center rounded-full p-1 hover:bg-muted transition focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            <Info className="h-4 w-4 text-muted-foreground" />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent
                          side="top"
                          className="max-w-[220px] text-xs sm:text-sm leading-relaxed"
                        >
                          <p>
                            Berapa banyak unit produk yang kamu hasilkan dari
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
                      className="h-11 text-base sm:text-lg rounded-lg text-right focus:ring-2 focus:ring-primary transition"
                      value={currentDisplayValue}
                      aria-invalid={isInvalid}
                      onChange={(e) => {
                        const display = e.currentTarget.value;
                        const raw = display
                          .replace(/\./g, "")
                          .replace(/[^\d]/g, "");
                        const num = raw ? Number(raw) : undefined;
                        field.handleChange(num);
                        setDisplayValue(formatDisplay(display));
                      }}
                      onBlur={() => {
                        const raw = currentDisplayValue
                          .replace(/\./g, "")
                          .replace(/[^\d]/g, "");
                        const num = raw ? Number(raw) : undefined;
                        field.handleChange(num);
                        setDisplayValue(formatDisplay(raw));
                        field.handleBlur?.();
                      }}
                    />

                    <FieldDescription className="text-sm text-muted-foreground">
                      Contoh: jika 1 batch menghasilkan 100 botol minuman, isi
                      100 di sini.
                    </FieldDescription>

                    {isInvalid && (
                      <FieldError
                        errors={field.state.meta?.errors?.map((m) => ({
                          message: m,
                        }))}
                      />
                    )}
                  </Field>
                );
              }}
            </form.Field>
          </FieldGroup>
        </div>

        {/* Ringkasan hasil perhitungan */}
        <div className="space-y-3">
          <BarisRingkasan
            label="💰 Total Biaya Produksi per Batch"
            value={formatRupiah(totalHppPerBatch)}
          />
          <BarisRingkasan
            label="📦 Biaya Produksi per Unit"
            value={formatRupiah(hppPerUnit)}
          />
        </div>
      </CardContent>
    </Card>
  );
}
