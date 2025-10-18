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
} from "@/components/ui/field";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider,
} from "@/components/ui/tooltip";

// ✅ pakai tipe global & schema
import type { FormLike, FieldApiLike } from "@/types/form";
import type { NilaiFormulir } from "@/lib/formschema";

const formatID = new Intl.NumberFormat("id-ID", {
  maximumFractionDigits: 0,
});

const toDisplay = (val: string | number | undefined) => {
  if (val === undefined || val === null || val === "") return "";
  const raw = String(val).replace(/\./g, "").replace(/[^\d]/g, "");
  return raw ? formatID.format(Number(raw)) : "";
};

export function StepHargaTarget({ form }: { form: FormLike }) {
  const [displayValues, setDisplayValues] = React.useState<
    Record<string, string>
  >({});

  // 📊 Field list dengan tipe terikat ke skema
  const fields: {
    name: Extract<
      keyof Pick<NilaiFormulir, "price" | "targetPerDay" | "daysPerMonth">,
      string
    >;
    label: string;
    tip: string;
    placeholder: string;
  }[] = [
    {
      name: "price",
      label: "Harga jual per unit (Rp)",
      tip: "Isi harga jual untuk satu produk.",
      placeholder: "Contoh: 15.000",
    },
    {
      name: "targetPerDay",
      label: "Target jual per hari",
      tip: "Perkiraan jumlah produk terjual per hari.",
      placeholder: "Contoh: 20",
    },
    {
      name: "daysPerMonth",
      label: "Hari jual per bulan",
      tip: "Berapa hari aktif jualan tiap bulan.",
      placeholder: "Contoh: 26",
    },
  ];

  return (
    <Card className="mt-4 shadow-sm sm:rounded-2xl">
      <CardHeader className="pb-1">
        <CardTitle className="text-lg sm:text-xl font-semibold">
          Hitung Harga & Target Penjualan
        </CardTitle>
        <CardDescription className="text-base text-muted-foreground">
          Masukkan harga dan target penjualan untuk melihat estimasi pendapatan
          bulanan.
        </CardDescription>
      </CardHeader>

      <CardContent className="grid gap-6 sm:grid-cols-3">
        <TooltipProvider delayDuration={150}>
          {fields.map(({ name, label, tip, placeholder }) => (
            <FieldGroup key={name}>
              <form.Field name={name}>
                {(field: FieldApiLike<number | undefined>) => {
                  const isInvalid = Boolean(field.state.meta?.errors?.length);
                  const rawValue = field.state.value;
                  const displayValue =
                    displayValues[name] ?? toDisplay(rawValue);
                  const hintId = `${name}-hint`;

                  return (
                    <Field
                      data-invalid={isInvalid}
                      className="flex flex-col gap-2 sm:gap-3"
                    >
                      <div className="flex items-center justify-between">
                        <FieldLabel
                          htmlFor={name}
                          className="font-medium text-sm sm:text-base"
                        >
                          {label}
                        </FieldLabel>

                        <Tooltip>
                          <TooltipTrigger asChild>
                            <button
                              type="button"
                              aria-describedby={hintId}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full hover:bg-muted transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              <Info className="h-4 w-4 text-muted-foreground" />
                              <span className="sr-only">Bantuan: {label}</span>
                            </button>
                          </TooltipTrigger>
                          <TooltipContent
                            side="top"
                            className="max-w-[240px] text-xs sm:text-sm leading-relaxed"
                          >
                            <p id={hintId}>{tip}</p>
                          </TooltipContent>
                        </Tooltip>
                      </div>

                      <Input
                        id={name}
                        type="text"
                        inputMode="numeric"
                        placeholder={placeholder}
                        className="h-11 text-base sm:text-lg rounded-lg text-right"
                        value={displayValue}
                        aria-invalid={isInvalid || undefined}
                        onChange={(e) => {
                          const display = e.currentTarget.value;
                          const raw = display
                            .replace(/\./g, "")
                            .replace(/[^\d]/g, "");
                          const num = raw ? Number(raw) : undefined;
                          field.handleChange(num);
                          setDisplayValues((prev) => ({
                            ...prev,
                            [name]: toDisplay(display),
                          }));
                        }}
                        onBlur={() => {
                          const raw = displayValue
                            .replace(/\./g, "")
                            .replace(/[^\d]/g, "");
                          const num = raw ? Number(raw) : undefined;
                          field.handleChange(num);
                          setDisplayValues((prev) => ({
                            ...prev,
                            [name]: toDisplay(raw),
                          }));
                          field.handleBlur?.();
                        }}
                      />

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
          ))}
        </TooltipProvider>

        {/* 📌 Tips bawah */}
        <div className="sm:col-span-3">
          <div className="rounded-xl border bg-muted/30 p-4 sm:p-5 text-sm sm:text-base text-primary leading-relaxed font-medium">
            <span className="font-semibold">Tips:</span> Coba ubah harga atau
            target jual <strong>lebih tinggi</strong> untuk melihat dampaknya ke
            perkiraan pendapatan.
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
