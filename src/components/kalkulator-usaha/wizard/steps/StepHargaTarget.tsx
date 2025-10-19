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
          label: "Harga jual (Rp)",
          tip: "Harga per unit.",
          placeholder: "Contoh: 15.000",
          isMoney: true,
        },
        {
          name: "targetPerDay" as const,
          label: "Target / hari (unit)",
          tip: "Perkiraan penjualan harian.",
          placeholder: "Contoh: 20",
        },
        {
          name: "daysPerMonth" as const,
          label: "Hari jual / bulan",
          tip: "Berapa hari aktif dalam sebulan.",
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
    <Card className="mx-auto mt-4 w-full max-w-screen-md lg:max-w-4xl rounded-2xl p-5 md:p-6 shadow-sm">
      <CardHeader className="pb-3 md:pb-4">
        <CardTitle className="text-xl md:text-2xl font-semibold tracking-tight">
          Harga & Target
        </CardTitle>
        <CardDescription className="text-sm md:text-base text-muted-foreground">
          Isi harga jual dan target penjualan.
        </CardDescription>
      </CardHeader>

      <CardContent className="min-w-0">
        <TooltipProvider delayDuration={120}>
          <div className="grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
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
                        className="flex flex-col gap-2"
                      >
                        <div className="flex items-center justify-between">
                          <FieldLabel htmlFor={name} className="font-medium">
                            {label}
                          </FieldLabel>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <button
                                type="button"
                                aria-describedby={hintId}
                                className="inline-flex h-7 w-7 items-center justify-center rounded-full hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                              >
                                <Info className="h-4 w-4 text-muted-foreground" />
                                <span className="sr-only">Bantuan</span>
                              </button>
                            </TooltipTrigger>
                            <TooltipContent
                              side="top"
                              className="max-w-[260px] text-sm"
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
                          className="h-11 text-right text-base rounded-lg"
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

          <div className="mt-6">
            <div className="rounded-xl border bg-muted/30 p-4 text-sm text-primary font-medium">
              Tips: Coba sesuaikan harga/target untuk melihat dampak omzet.
            </div>
          </div>
        </TooltipProvider>
      </CardContent>
    </Card>
  );
}
