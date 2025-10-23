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
        {/* Header */}
        <header className="space-y-2">
          <h2 className="text-base font-semibold">HPP Lengkap (Profesional)</h2>
          <p className="text-sm text-muted-foreground">
            Lengkapi bahan baku dan kemasan sesuai format profesional. Setiap
            kolom otomatis dihitung.
          </p>
        </header>

        {/* Form Field */}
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

            const addRow = (): void => {
              const newRow: HppRow = {
                name: "",
                category: "",
                unit: "",
                price: undefined,
                quantity: "",
              };
              field.handleChange([...rows, newRow]);
            };

            const removeRow = (i: number): void => {
              const updated = rows.filter((_, idx) => idx !== i);
              field.handleChange(updated);
            };

            return (
              <>
                <div
                  className={`relative border border-border/40 rounded-xl transition-all duration-300 ${
                    rows.length > 5
                      ? "max-h-72 overflow-y-auto pr-2 [scrollbar-width:thin] hover:[scrollbar-color:theme(colors.muted.DEFAULT)_transparent]"
                      : ""
                  }`}
                >
                  <table className="w-full text-sm border-collapse">
                    <thead className="sticky top-0 z-10 bg-background">
                      <tr className="text-muted-foreground border-b border-border/40 bg-background">
                        <th className="text-left p-2">Nama Komponen</th>
                        <th className="text-left p-2">Kategori</th>
                        <th className="text-left p-2">Satuan</th>
                        <th className="text-right p-2">Harga / Satuan (Rp)</th>
                        <th className="text-right p-2">Jumlah / Produk</th>
                        <th className="text-right p-2">Total (Rp)</th>
                        <th />
                      </tr>
                    </thead>

                    <tbody>
                      {rows.length === 0 && (
                        <tr>
                          <td
                            colSpan={7}
                            className="text-center text-sm text-muted-foreground italic py-4"
                          >
                            Belum ada data. Tambahkan item di bawah.
                          </td>
                        </tr>
                      )}

                      {rows.map((row, i) => {
                        const rowTotal = calcRowTotal(row);
                        return (
                          <tr
                            key={i}
                            className="border-t border-border/20 bg-background"
                          >
                            <td className="p-2">
                              <Input
                                placeholder="Contoh: Botol plastik"
                                value={row.name}
                                onChange={(e) =>
                                  updateRow(i, "name", e.target.value)
                                }
                              />
                            </td>

                            <td className="p-2">
                              <Input
                                placeholder="Contoh: Kemasan Primer"
                                value={row.category}
                                onChange={(e) =>
                                  updateRow(i, "category", e.target.value)
                                }
                              />
                            </td>

                            <td className="p-2 w-[90px]">
                              <Input
                                placeholder="pcs/kg"
                                value={row.unit}
                                onChange={(e) =>
                                  updateRow(i, "unit", e.target.value)
                                }
                              />
                            </td>

                            <td className="p-2 w-[130px]">
                              <Input
                                inputMode="numeric"
                                className="text-right"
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
                            </td>

                            <td className="p-2 w-[100px]">
                              <Input
                                inputMode="decimal"
                                className="text-right"
                                placeholder="0.25"
                                value={row.quantity}
                                onChange={(e) =>
                                  updateRow(i, "quantity", e.target.value)
                                }
                              />
                            </td>

                            <td className="p-2 text-right font-medium">
                              {formatRupiah(rowTotal)}
                            </td>

                            <td className="p-2 text-center">
                              {rows.length > 1 && (
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => removeRow(i)}
                                  aria-label={`Hapus baris ke-${i + 1}`}
                                  className="text-destructive hover:bg-destructive/10"
                                >
                                  ✕
                                </Button>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>

                  {rows.length > 5 && (
                    <div className="pointer-events-none absolute bottom-0 left-0 w-full h-6 bg-gradient-to-t from-background to-transparent" />
                  )}
                </div>

                <Button
                  type="button"
                  onClick={addRow}
                  className="inline-flex items-center gap-2"
                >
                  + Tambah Item
                </Button>

                <Separator className="my-4" />

                {/* Output Per Batch */}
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

                {/* Ringkasan */}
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
              </>
            );
          }}
        </form.Field>
      </div>
    </section>
  );
}
