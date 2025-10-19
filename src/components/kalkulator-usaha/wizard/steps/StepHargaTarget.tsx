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
import type { FormLike, FieldApiLike } from "@/types/form";
import type { NilaiFormulir } from "@/lib/formschema";

const nfID2 = new Intl.NumberFormat("id-ID");
const formatNumber = (val: string | number | undefined) => {
  if (val === undefined || val === null || val === "") return "";
  const raw = String(val).replace(/\./g, "").replace(/[^\d]/g, "");
  return raw ? nfID2.format(Number(raw)) : "";
};

export function StepHargaTarget({ form }: { form: FormLike }) {
  const [displayValues, setDisplayValues] = React.useState<
    Record<string, string>
  >({});

  const fields = React.useMemo(
    () =>
      [
        {
          name: "price" as const,
          label: "Harga jual per unit (Rp)",
          tip: "Isi harga jual untuk satu produk.",
          placeholder: "Contoh: 15.000",
          isMoney: true,
        },
        {
          name: "targetPerDay" as const,
          label: "Target jual per hari (unit)",
          tip: "Perkiraan jumlah produk terjual per hari.",
          placeholder: "Contoh: 20",
        },
        {
          name: "daysPerMonth" as const,
          label: "Hari jual per bulan",
          tip: "Berapa hari aktif jualan tiap bulan.",
          placeholder: "Contoh: 26",
        },
      ] satisfies Array<{
        name: Extract<
          keyof Pick<NilaiFormulir, "price" | "targetPerDay" | "daysPerMonth">,
          string
        >;
        label: string;
        tip: string;
        placeholder: string;
        isMoney?: boolean;
      }>,
    []
  );

  return (
    <Card className="mx-auto mt-4 w-full max-w-screen-md lg:max-w-4xl rounded-2xl p-4 sm:p-6 shadow-sm">
      <CardHeader className="pb-2 sm:pb-4">
        <CardTitle className="text-lg sm:text-2xl font-semibold text-pretty">
          Hitung Harga & Target Penjualan
        </CardTitle>
        <CardDescription className="text-sm sm:text-base text-muted-foreground text-balance">
          Masukkan harga dan target penjualan untuk melihat estimasi pendapatan
          bulanan.
        </CardDescription>
      </CardHeader>

      <CardContent className="min-w-0 overflow-hidden">
        <TooltipProvider delayDuration={150}>
          <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {fields.map(({ name, label, tip, placeholder }) => (
              <FieldGroup key={name}>
                <form.Field name={name}>
                  {(field: FieldApiLike<number | undefined>) => {
                    const isInvalid = Boolean(field.state.meta?.errors?.length);
                    const rawValue = field.state.value;
                    const displayValue =
                      displayValues[name] ?? formatNumber(rawValue);
                    const hintId = `${name}-hint`;

                    return (
                      <Field
                        data-invalid={isInvalid}
                        className="flex flex-col gap-2 min-w-0"
                      >
                        <div className="flex items-center justify-between">
                          <FieldLabel
                            htmlFor={name}
                            className="text-sm sm:text-base font-medium"
                          >
                            {label}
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
                                  Bantuan: {label}
                                </span>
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
                          className="h-10 sm:h-11 text-right text-base sm:text-lg rounded-lg"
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
                              [name]: formatNumber(display),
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
                              [name]: formatNumber(raw),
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
          </div>

          <div className="mt-6 sm:col-span-3">
            <div className="rounded-xl border bg-muted/30 p-4 text-sm sm:text-base text-primary leading-relaxed font-medium">
              <span className="font-semibold">Tips:</span> Coba naikkan harga
              atau target jual untuk melihat dampaknya ke omzet.
            </div>
          </div>
        </TooltipProvider>
      </CardContent>
    </Card>
  );
}
