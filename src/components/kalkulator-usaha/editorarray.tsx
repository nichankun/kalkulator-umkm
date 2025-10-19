"use client";

import * as React from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field as FieldWrapper, FieldError } from "@/components/ui/field";

import type { FormLike, FieldApiLike, FieldArrayApiLike } from "@/types/form";
import type { NilaiFormulir } from "@/lib/formschema";

const formatID = (n?: number | string) => {
  if (n === undefined || n === null || n === "") return "";
  const num = typeof n === "string" ? Number(n) : n;
  return Number.isFinite(num) ? new Intl.NumberFormat("id-ID").format(num) : "";
};

const parseNumeric = (s: string) => {
  const raw = s.replace(/\./g, "").replace(/[^\d]/g, "");
  return raw ? Number(raw) : undefined;
};

// Ambil key array dari skema
type ArrayName = {
  [K in keyof NilaiFormulir]: NilaiFormulir[K] extends unknown[] ? K : never;
}[keyof NilaiFormulir];

// Ambil tipe item dalam array
type ItemOf<K extends ArrayName> = NilaiFormulir[K] extends (infer U)[]
  ? U
  : never;

// Kolom angka yang didukung
type NumberKey = "price" | "cost";

export function EditorArray<K extends ArrayName>({
  form,
  name,
  headers,
  numberKey,
  title,
  subtitle,
}: {
  form: FormLike;
  name: K;
  headers: [string, string];
  numberKey: NumberKey;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="min-w-0 space-y-6">
      {/* Header */}
      <header className="space-y-1">
        <h3 className="text-xl font-semibold text-pretty">{title}</h3>
        {subtitle && (
          <p className="text-sm text-muted-foreground leading-relaxed text-balance">
            {subtitle}
          </p>
        )}
      </header>

      {/* Table wrapper */}
      <div className="min-w-0 rounded-xl border bg-muted/10 p-4 shadow-sm overflow-hidden">
        {/* Header row (❗ sembunyikan di mobile) */}
        <div className="hidden sm:grid grid-cols-[minmax(0,1fr)_minmax(120px,180px)_40px] items-center gap-3 pb-2 border-b text-xs sm:text-sm text-muted-foreground font-medium">
          <div className="truncate">{headers[0]}</div>
          <div className="text-right truncate">{headers[1]}</div>
          <div aria-hidden />
        </div>

        {/* Rows */}
        <form.Field name={name} mode="array">
          {(fa: FieldArrayApiLike<ItemOf<K>>) => (
            <div className="min-w-0 space-y-4">
              {fa.state.value.length === 0 && (
                <div className="py-6 text-center text-sm text-muted-foreground italic">
                  Belum ada data, tambahkan di bawah.
                </div>
              )}

              {fa.state.value.map((_, idx) => (
                <div
                  key={idx}
                  className="
                    grid gap-3 py-3 border-b last:border-none rounded-lg
                    sm:grid-cols-[minmax(0,1fr)_minmax(120px,180px)_40px]
                    grid-cols-1
                    hover:bg-muted/20 transition
                  "
                >
                  {/* Nama */}
                  <form.Field name={`${name}.${idx}.name` as const}>
                    {(f: FieldApiLike<string>) => (
                      <FieldWrapper className="min-w-0">
                        <Input
                          value={f.state.value ?? ""}
                          onChange={(e) => f.handleChange(e.target.value)}
                          placeholder="Contoh: Mesin press"
                          autoComplete="off"
                          className="h-10 w-full"
                        />
                        <FieldError
                          errors={f.state.meta?.errors?.map((m) => ({
                            message: m,
                          }))}
                        />
                      </FieldWrapper>
                    )}
                  </form.Field>

                  {/* Angka */}
                  <form.Field name={`${name}.${idx}.${numberKey}` as const}>
                    {(f: FieldApiLike<number | undefined>) => (
                      <FieldWrapper className="min-w-0">
                        <Input
                          type="text"
                          inputMode="numeric"
                          className="h-10 w-full text-right"
                          value={formatID(f.state.value)}
                          onChange={(e) =>
                            f.handleChange(parseNumeric(e.currentTarget.value))
                          }
                          placeholder="0"
                          autoComplete="off"
                        />
                        <FieldError
                          errors={f.state.meta?.errors?.map((m) => ({
                            message: m,
                          }))}
                        />
                      </FieldWrapper>
                    )}
                  </form.Field>

                  {/* Tombol hapus */}
                  <div className="flex items-center justify-end">
                    <button
                      type="button"
                      onClick={() => fa.removeValue(idx)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md text-destructive hover:bg-destructive/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      aria-label={`Hapus baris ke-${idx + 1}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </form.Field>
      </div>

      {/* Tombol tambah baris */}
      <form.Field name={name} mode="array">
        {(fa: FieldArrayApiLike<ItemOf<K>>) => (
          <Button
            type="button"
            variant="secondary"
            size="lg"
            onClick={() => {
              const newItem =
                numberKey === "price"
                  ? ({ name: "", price: 0 } as ItemOf<K>)
                  : ({ name: "", cost: 0 } as ItemOf<K>);
              fa.pushValue(newItem);
            }}
            className="w-full sm:w-auto font-medium"
          >
            <Plus className="mr-2 h-4 w-4" /> Tambah Baris Baru
          </Button>
        )}
      </form.Field>
    </section>
  );
}
