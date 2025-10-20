"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
  FieldDescription,
} from "@/components/ui/field";
import type { FormLike, FieldApiLike } from "@/types/form";
import { EditorArray } from "../../editorarray";
import { BarisRingkasan } from "../../barisringkasan";
import { formatRupiah } from "@/lib/idr";

const nfID = new Intl.NumberFormat("id-ID");
const formatAngka = (val: string | number | undefined) => {
  if (val === undefined || val === null || val === "") return "";
  const raw = String(val).replace(/\./g, "").replace(/[^\d]/g, "");
  return raw ? nfID.format(Number(raw)) : "";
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
    <section className="mx-auto mt-4 w-full max-w-screen-md lg:max-w-4xl px-4">
      <div className="space-y-6 md:space-y-8">
        <EditorArray
          form={form}
          title="Biaya per Batch"
          subtitle="Bahan baku, kemasan, dll."
          headers={["Komponen", "Biaya (Rp)"]}
          name="hppItems"
          numberKey="cost"
          placeholderName="Contoh: ayam, bawang, garam"
          placeholderValue="Contoh: 65.000"
        />

        {/* Tanpa card/border: bidang input simpel */}
        <FieldGroup>
          <form.Field name="outputPerBatch">
            {(field: FieldApiLike<number | undefined>) => {
              const isInvalid = Boolean(field.state.meta?.errors?.length);
              const rawValue = field.state.value;
              const currentDisplayValue = displayValue || formatAngka(rawValue);
              const hintId = "outputPerBatch-hint";

              return (
                <Field data-invalid={isInvalid} className="flex flex-col gap-2">
                  <FieldLabel htmlFor="outputPerBatch" className="font-medium">
                    Jumlah produk per batch{" "}
                    <span className="text-destructive">*</span>
                  </FieldLabel>

                  <Input
                    id="outputPerBatch"
                    type="text"
                    inputMode="numeric"
                    placeholder="Contoh: 100"
                    className="h-11 text-right text-base rounded-lg"
                    value={currentDisplayValue}
                    aria-invalid={isInvalid || undefined}
                    aria-describedby={hintId}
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

                  <FieldDescription
                    id={hintId}
                    className="text-sm text-muted-foreground"
                  >
                    Contoh: 1 batch menghasilkan 100 unit → isi 100.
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

        <div className="space-y-2">
          <BarisRingkasan
            label="Total Biaya per Batch"
            value={formatRupiah(totalHppPerBatch)}
          />
          <BarisRingkasan
            label="HPP per Unit"
            value={formatRupiah(hppPerUnit)}
          />
        </div>
      </div>
    </section>
  );
}
