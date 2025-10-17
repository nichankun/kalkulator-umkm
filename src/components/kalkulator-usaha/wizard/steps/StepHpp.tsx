"use client";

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

const formatDisplay = (val: string) => {
  const raw = val.replace(/\./g, "").replace(/[^\d]/g, "");
  if (!raw) return "";
  return Number(raw).toLocaleString("id-ID");
};

export function StepHpp({
  form,
  totalHppPerBatch,
  hppPerUnit,
}: {
  form: any;
  totalHppPerBatch: number;
  hppPerUnit: number;
}) {
  return (
    <Card className="border-dashed mt-4 space-y-4">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">
          🧪 Biaya Produksi per Batch (HPP)
        </CardTitle>
        <CardDescription>
          Masukkan bahan baku, kemasan, dan output per batch.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        <EditorArray
          form={form}
          title="Biaya Produksi per Batch (HPP)"
          subtitle="Masukkan bahan baku, kemasan, dll."
          headers={["Komponen", "Biaya (Rp)"]}
          name="hppItems"
          numberKey="cost"
        />

        <div className="rounded-xl border bg-muted/20 p-4">
          <FieldGroup>
            <form.Field name="outputPerBatch">
              {(field: any) => {
                const isInvalid =
                  field.state.meta?.isTouched &&
                  field.state.meta?.errors?.length;
                const current = field.state.value;
                const valueAsString =
                  current === undefined || current === null
                    ? ""
                    : String(current);

                return (
                  <Field data-invalid={Boolean(isInvalid)}>
                    <div className="flex items-center gap-2">
                      <FieldLabel htmlFor={field.name}>
                        Output per Batch (unit)
                      </FieldLabel>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            type="button"
                            aria-label="Bantuan output per batch"
                            className="inline-flex"
                          >
                            <Info className="h-4 w-4 text-muted-foreground" />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent side="top">
                          <p>
                            Berapa unit yang dihasilkan dari 1 batch produksi.
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </div>

                    <Input
                      id={field.name}
                      type="text"
                      inputMode="numeric"
                      className="text-right"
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
                        e.currentTarget.value = formatDisplay(display);
                      }}
                      onBlur={field.handleBlur}
                      placeholder="contoh: 100"
                      aria-invalid={Boolean(isInvalid)}
                    />
                    <FieldDescription>
                      Contoh: 1 batch menghasilkan 100 unit.
                    </FieldDescription>
                    {isInvalid ? (
                      <FieldError errors={field.state.meta?.errors} />
                    ) : null}
                  </Field>
                );
              }}
            </form.Field>
          </FieldGroup>
        </div>

        <div className="space-y-2">
          <BarisRingkasan
            label="Total HPP / Batch"
            value={formatRupiah(totalHppPerBatch)}
          />
          <BarisRingkasan label="HPP / Unit" value={formatRupiah(hppPerUnit)} />
        </div>
      </CardContent>
    </Card>
  );
}

/* eslint-enable @typescript-eslint/no-explicit-any */
