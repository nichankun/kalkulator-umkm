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
} from "@/components/ui/tooltip";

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

export function StepHargaTarget({ form }: { form: FormLike }) {
  const [displayValues, setDisplayValues] = React.useState<
    Record<string, string>
  >({});

  const fields: {
    name: "price" | "targetPerDay" | "daysPerMonth";
    label: string;
    tip: string;
    placeholder: string;
  }[] = [
    {
      name: "price",
      label: "Harga jual per unit (Rp)",
      tip: "Isi berapa harga jual per satuan produkmu.",
      placeholder: "Contoh: 15.000",
    },
    {
      name: "targetPerDay",
      label: "Target jual per hari",
      tip: "Perkiraan jumlah produk yang ingin kamu jual per hari.",
      placeholder: "Contoh: 20",
    },
    {
      name: "daysPerMonth",
      label: "Hari jual per bulan",
      tip: "Perkirakan berapa hari kamu berjualan dalam sebulan.",
      placeholder: "Contoh: 26",
    },
  ];

  return (
    <Card className="border-dashed mt-4 space-y-6 shadow-sm sm:rounded-2xl">
      <CardHeader className="pb-1">
        <CardTitle className="text-lg sm:text-xl font-semibold flex items-center gap-2">
          📊 Hitung Harga & Target Penjualan
        </CardTitle>
        <CardDescription className="text-base text-muted-foreground">
          Masukkan perkiraan harga jual dan target penjualan kamu. Form ini
          membantu menghitung potensi pendapatan bulanan 📈
        </CardDescription>
      </CardHeader>

      <CardContent className="grid gap-6 sm:grid-cols-3">
        {fields.map(({ name, label, tip, placeholder }) => (
          <FieldGroup key={name}>
            <form.Field name={name}>
              {(field: FieldApiLike<number | undefined>) => {
                const isInvalid = Boolean(field.state.meta?.errors?.length);
                const rawValue = field.state.value;
                const displayValue =
                  displayValues[name] || formatDisplay(rawValue);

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
                            aria-label={`Bantuan ${label}`}
                            className="inline-flex items-center justify-center rounded-full p-1 hover:bg-muted transition focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            <Info className="h-4 w-4 text-muted-foreground" />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent
                          side="top"
                          className="max-w-[200px] text-xs sm:text-sm leading-relaxed"
                        >
                          <p>{tip}</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>

                    <Input
                      id={name}
                      type="text"
                      inputMode="numeric"
                      placeholder={placeholder}
                      className="h-11 text-base sm:text-lg rounded-lg border focus:ring-2 focus:ring-primary transition"
                      value={displayValue}
                      aria-invalid={isInvalid}
                      aria-describedby={`${name}-desc`}
                      onChange={(e) => {
                        const display = e.currentTarget.value;
                        const raw = display
                          .replace(/\./g, "")
                          .replace(/[^\d]/g, "");
                        const num = raw ? Number(raw) : undefined;
                        field.handleChange(num);
                        setDisplayValues((prev) => ({
                          ...prev,
                          [name]: formatDisplay(display),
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
                          [name]: formatDisplay(raw),
                        }));
                        field.handleBlur?.();
                      }}
                    />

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
        ))}

        <div className="sm:col-span-3">
          <div
            id="price-desc"
            className="rounded-xl border bg-muted/30 p-4 sm:p-5 text-sm sm:text-base text-muted-foreground leading-relaxed"
          >
            💡 <span className="font-medium">Tips:</span> Coba ubah harga atau
            target jual sekitar <strong>10–20%</strong> untuk melihat seberapa
            besar pengaruhnya terhadap pendapatan kamu.
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
