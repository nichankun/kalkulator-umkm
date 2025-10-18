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

const formatDisplay = (val: string) => {
  const raw = val.replace(/\./g, "").replace(/[^\d]/g, "");
  if (!raw) return "";
  return Number(raw).toLocaleString("id-ID");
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
                {(field: FieldApiLike<number | undefined>) => {
                  const isInvalid = Boolean(field.state.meta?.errors?.length);
                  const current = field.state.value;
                  const valueAsString =
                    current === undefined || current === null
                      ? ""
                      : String(current);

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
                        <FieldLabel htmlFor={fieldName}>{label}</FieldLabel>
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
                        id={fieldName}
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
                          const num = raw ? Number(raw) : undefined;
                          field.handleChange(num as any);
                          e.currentTarget.value = formatDisplay(display);
                        }}
                        aria-invalid={isInvalid}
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
          )
        )}

        <div className="md:col-span-3">
          <div className="rounded-xl border bg-muted/30 p-3 text-sm text-muted-foreground">
            Coba ubah 10–20% untuk melihat sensitivitas harga 😉
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
