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
import { useIsMobile } from "@/hooks/use-mobile";

const formatID = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 });

const toDisplay = (val: string | number | undefined) => {
  if (val === undefined || val === null || val === "") return "";
  const raw = String(val).replace(/\./g, "").replace(/[^\d]/g, "");
  return raw ? formatID.format(Number(raw)) : "";
};

export function StepHargaTarget({ form }: { form: FormLike }) {
  const isMobile = useIsMobile();
  const [displayValues, setDisplayValues] = React.useState<
    Record<string, string>
  >({});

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
    <Card
      className={`mt-4 shadow-sm transition-all ${
        isMobile ? "mx-2 rounded-xl p-4" : "mx-auto max-w-4xl rounded-2xl p-6"
      }`}
    >
      <CardHeader className={`${isMobile ? "pb-2" : "pb-4"}`}>
        <CardTitle
          className={`${isMobile ? "text-lg" : "text-2xl"} font-semibold`}
        >
          Hitung Harga & Target Penjualan
        </CardTitle>
        <CardDescription
          className={`${
            isMobile ? "text-sm" : "text-base"
          } text-muted-foreground`}
        >
          Masukkan harga dan target penjualan untuk melihat estimasi pendapatan
          bulanan.
        </CardDescription>
      </CardHeader>

      <CardContent
        className={`${isMobile ? "space-y-6" : "grid gap-6 sm:grid-cols-3"}`}
      >
        <TooltipProvider delayDuration={150}>
          {fields.map(({ name, label, tip, placeholder }) => (
            <FieldGroup key={name} className={`${isMobile ? "w-full" : ""}`}>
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
                      className="flex flex-col gap-2"
                    >
                      <div className="flex items-center justify-between">
                        <FieldLabel
                          htmlFor={name}
                          className={`${
                            isMobile ? "text-sm" : "text-base"
                          } font-medium`}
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
                        className={`text-right ${
                          isMobile
                            ? "h-10 text-base rounded-lg"
                            : "h-11 text-lg rounded-lg"
                        }`}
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
        <div className={`${isMobile ? "mt-6" : "sm:col-span-3"}`}>
          <div className="rounded-xl border bg-muted/30 p-4 text-sm sm:text-base text-primary leading-relaxed font-medium">
            <span className="font-semibold">Tips:</span> Coba ubah harga atau
            target jual <strong>lebih tinggi</strong> untuk melihat dampaknya ke
            perkiraan pendapatan.
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
