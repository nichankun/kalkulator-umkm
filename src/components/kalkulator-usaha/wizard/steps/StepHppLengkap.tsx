// src/components/kalkulator-usaha/wizard/StepHppLengkap.tsx
"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { Trash2 } from "lucide-react";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
  FieldDescription,
} from "@/components/ui/field";
import type { FormLike, FieldApiLike } from "@/types/form";
import { BarisRingkasan } from "../../barisringkasan";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { formatRupiah } from "@/lib/idr";

interface HppRow {
  name: string;
  category: string;
  unit: string;
  price: number | undefined;
  quantity: string;
  loss?: number;
}

const nfID = new Intl.NumberFormat("id-ID");
const formatAngka = (val: string | number | undefined): string => {
  if (val === undefined || val === null || val === "") return "";
  const raw = String(val).replace(/\./g, "").replace(/[^\d]/g, "");
  return raw ? nfID.format(Number(raw)) : "";
};

export function StepHppLengkap({
  form,
  totalHppPerBatch,
  hppPerUnit,
}: {
  form: FormLike;
  totalHppPerBatch: number;
  hppPerUnit: number;
}) {
  const [displayValue, setDisplayValue] = React.useState<string>("");

  const calcRowTotal = (row: HppRow): number => {
    const price = row.price ?? 0;
    const qty = Number(String(row.quantity).replace(",", ".")) || 0;
    return Number.isFinite(price * qty) ? price * qty : 0;
  };

  return (
    <section className="mx-auto mt-4 w-full max-w-screen-md lg:max-w-4xl px-4">
      <div className="space-y-6 md:space-y-8">
        <header className="space-y-2">
          <h2 className="text-base font-semibold">HPP Lengkap (Profesional)</h2>
          <p className="text-sm text-muted-foreground">
            Lengkapi bahan baku dan kemasan sesuai format profesional. Setiap
            kolom otomatis dihitung.
          </p>
        </header>

        <form.Field name="hppLengkap">
          {(field: FieldApiLike<HppRow[]>) => {
            const rows = field.state.value ?? [];

            const updateRow = <K extends keyof HppRow>(
              index: number,
              key: K,
              value: HppRow[K]
            ) => {
              const updated = [...rows];
              updated[index] = { ...updated[index], [key]: value };
              field.handleChange(updated);
            };

            const addRow = () => {
              const newRow: HppRow = {
                name: "",
                category: "",
                unit: "",
                price: undefined,
                quantity: "",
                loss: 0,
              };
              field.handleChange([...rows, newRow]);
            };

            const removeRow = (i: number) => {
              const updated = rows.filter((_, idx) => idx !== i);
              field.handleChange(updated);
            };

            return (
              <>
                <div className="min-w-0 space-y-4 transition-all duration-300">
                  {/* ⬇️ Tambahkan scroll horizontal di desktop kecil */}
                  <div className="w-full overflow-x-auto rounded-md border border-muted/30 bg-background/30 scrollbar-thin scrollbar-thumb-muted/40 scrollbar-track-transparent">
                    <div className="min-w-max">
                      {/* Header */}
                      <div className="hidden sm:grid grid-cols-[minmax(140px,1.5fr)_minmax(100px,1fr)_minmax(60px,0.8fr)_minmax(110px,1fr)_minmax(90px,1fr)_minmax(110px,1fr)_auto] items-center gap-3 pb-2 text-xs sm:text-sm text-muted-foreground font-medium border-b">
                        <div>Nama Bahan</div>
                        <div>Kategori</div>
                        <div>Satuan</div>
                        <div className="text-right">Harga / Satuan (Rp)</div>
                        <div className="text-right">Jumlah / Produk</div>
                        <div className="text-right">Total (Rp)</div>
                        <div aria-hidden />
                      </div>

                      {/* Rows */}
                      <div
                        className={`space-y-4 transition-all duration-300 ${
                          rows.length > 5
                            ? "relative max-h-72 overflow-y-auto pr-2 [scrollbar-width:thin] hover:[scrollbar-color:theme(colors.muted.DEFAULT)_transparent]"
                            : ""
                        }`}
                      >
                        {rows.length === 0 && (
                          <div className="py-4 text-center text-sm text-muted-foreground italic">
                            Belum ada data. Tambahkan item di bawah.
                          </div>
                        )}

                        {rows.map((row, i) => {
                          const rowTotal = calcRowTotal(row);
                          return (
                            <div
                              key={i}
                              className="grid gap-3 py-2 border-b last:border-none sm:grid-cols-[minmax(140px,1.5fr)_minmax(100px,1fr)_minmax(60px,0.8fr)_minmax(110px,1fr)_minmax(90px,1fr)_minmax(110px,1fr)_auto] grid-cols-1"
                            >
                              <Input
                                placeholder="Nama Bahan"
                                value={row.name}
                                onChange={(e) =>
                                  updateRow(i, "name", e.target.value)
                                }
                                className="h-10"
                              />
                              <Input
                                placeholder="Kategori"
                                value={row.category}
                                onChange={(e) =>
                                  updateRow(i, "category", e.target.value)
                                }
                                className="h-10"
                              />
                              <Input
                                placeholder="(pcs/kg)"
                                value={row.unit}
                                onChange={(e) =>
                                  updateRow(i, "unit", e.target.value)
                                }
                                className="h-10"
                              />
                              <Input
                                inputMode="numeric"
                                className="text-right h-10"
                                placeholder="1.200"
                                value={formatAngka(row.price)}
                                onChange={(e) => {
                                  const val = e.currentTarget.value
                                    .replace(/\./g, "")
                                    .replace(/[^\d]/g, "");
                                  updateRow(
                                    i,
                                    "price",
                                    val ? Number(val) : undefined
                                  );
                                }}
                              />
                              <Input
                                inputMode="decimal"
                                className="text-right h-10"
                                placeholder="0.25"
                                value={row.quantity}
                                onChange={(e) =>
                                  updateRow(i, "quantity", e.target.value)
                                }
                              />
                              <div className="text-right font-medium self-center">
                                {formatRupiah(rowTotal)}
                              </div>
                              <div className="flex items-center justify-end">
                                {rows.length > 1 && (
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => removeRow(i)}
                                    aria-label={`Hapus baris ke-${i + 1}`}
                                    className="text-destructive hover:bg-destructive/10"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                )}
                              </div>
                            </div>
                          );
                        })}

                        {rows.length > 5 && (
                          <div className="pointer-events-none absolute bottom-0 left-0 w-full h-6 bg-gradient-to-t from-background to-transparent" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <Button
                  type="button"
                  onClick={addRow}
                  className="inline-flex items-center gap-2"
                >
                  + Tambah Item
                </Button>

                <Separator className="my-4" />

                <FieldGroup>
                  <form.Field name="outputPerBatch">
                    {(field: FieldApiLike<number | undefined>) => {
                      const isInvalid = Boolean(
                        field.state.meta?.errors?.length
                      );
                      const rawValue = field.state.value;
                      const currentDisplayValue =
                        displayValue || formatAngka(rawValue);
                      const hintId = "outputPerBatch-hint";

                      return (
                        <Field
                          data-invalid={isInvalid}
                          className="flex flex-col gap-2"
                        >
                          <FieldLabel
                            htmlFor="outputPerBatch"
                            className="font-medium"
                          >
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

                <div className="space-y-2 mt-4">
                  <BarisRingkasan
                    label="Total Biaya per Batch"
                    value={formatRupiah(totalHppPerBatch)}
                  />
                  <BarisRingkasan
                    label="HPP per Unit"
                    value={formatRupiah(hppPerUnit)}
                  />
                </div>
              </>
            );
          }}
        </form.Field>
      </div>
    </section>
  );
}
