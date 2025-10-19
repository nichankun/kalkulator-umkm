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
import { EditorArray } from "../../editorarray";
import { BarisRingkasan } from "../../barisringkasan";
import { formatRupiah } from "@/lib/idr";
import type { FormLike, FieldApiLike } from "@/types/form";
import { cn } from "@/lib/utils";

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
    <Card className="mx-auto mt-4 w-full max-w-screen-md lg:max-w-4xl rounded-2xl p-5 md:p-6 shadow-sm">
      <CardHeader className="pb-3 md:pb-4">
        <CardTitle className="text-xl md:text-2xl font-semibold tracking-tight">
          Biaya Produksi (HPP)
        </CardTitle>
        <CardDescription className="text-sm md:text-base text-muted-foreground">
          Masukkan biaya per batch dan jumlah produk per batch.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6 md:space-y-8">
        <EditorArray
          form={form}
          title="Biaya per Batch"
          subtitle="Bahan baku, kemasan, dll."
          headers={["Komponen", "Biaya (Rp)"]}
          name="hppItems"
          numberKey="cost"
        />

        <div className="rounded-xl border bg-muted/20 p-4 md:p-5">
          <TooltipProvider delayDuration={120}>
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
                      className="flex flex-col gap-2"
                    >
                      <div className="flex items-center justify-between">
                        <FieldLabel
                          htmlFor="outputPerBatch"
                          className="font-medium"
                        >
                          Jumlah produk per batch{" "}
                          <span className="text-destructive">*</span>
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
                            <p id={hintId}>
                              Berapa unit jadi dari 1 proses produksi (1 batch).
                            </p>
                          </TooltipContent>
                        </Tooltip>
                      </div>

                      <Input
                        id="outputPerBatch"
                        type="text"
                        inputMode="numeric"
                        placeholder="Contoh: 100"
                        className={cn(
                          "h-11 text-right text-base rounded-lg",
                          (!rawValue || rawValue < 1) &&
                            "border-amber-500 ring-amber-500/30"
                        )}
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

                      <FieldDescription className="text-sm text-muted-foreground">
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
          </TooltipProvider>
        </div>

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
      </CardContent>
    </Card>
  );
}
