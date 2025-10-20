"use client";

import * as React from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Field as FieldWrapper,
  FieldLabel,
  FieldError,
} from "@/components/ui/field";

import type { FormLike, FieldApiLike, FieldArrayApiLike } from "@/types/form";
import type { NilaiFormulir } from "@/lib/formschema";

const nf = new Intl.NumberFormat("id-ID");
const formatID = (n?: number | string) => {
  if (n === undefined || n === null || n === "") return "";
  const num = typeof n === "string" ? Number(n) : n;
  return Number.isFinite(num) ? nf.format(num) : "";
};

const parseNumeric = (s: string) => {
  const raw = s.replace(/\./g, "").replace(/[^\d]/g, "");
  return raw ? Number(raw) : undefined;
};

type ArrayName = {
  [K in keyof NilaiFormulir]: NilaiFormulir[K] extends unknown[] ? K : never;
}[keyof NilaiFormulir];

type ItemOf<K extends ArrayName> = NilaiFormulir[K] extends (infer U)[]
  ? U
  : never;

type NumberKey = "price" | "cost";

export const EditorArray = React.memo(function EditorArray<
  K extends ArrayName
>({
  form,
  name,
  headers,
  numberKey,
  title,
  subtitle,
  placeholderName,
  placeholderValue,
}: {
  form: FormLike;
  name: K;
  headers: [string, string];
  numberKey: NumberKey;
  title: string;
  subtitle?: string;
  placeholderName?: string;
  placeholderValue?: string;
}) {
  return (
    <section className="min-w-0 space-y-6">
      {/* 🧭 Judul bagian */}
      <header className="space-y-1">
        <h2 className="text-base font-semibold leading-tight">{title}</h2>
        {subtitle && (
          <p className="text-sm text-muted-foreground leading-relaxed">
            {subtitle}
          </p>
        )}
      </header>

      <div className="min-w-0 space-y-4">
        {/* 📊 Header kolom (desktop) */}
        <div className="hidden sm:grid grid-cols-[minmax(0,1fr)_minmax(120px,180px)_40px] items-center gap-3 pb-2 text-xs sm:text-sm text-muted-foreground font-medium border-b">
          <div>{headers[0]}</div>
          <div className="text-right">{headers[1]}</div>
          <div aria-hidden />
        </div>

        <form.Field name={name} mode="array">
          {(fa: FieldArrayApiLike<ItemOf<K>>) => {
            const itemCount = fa.state.value.length;
            return (
              <div className="min-w-0 space-y-4">
                {/* 🪄 Placeholder kalau kosong */}
                {itemCount === 0 && (
                  <div className="py-4 text-center text-sm text-muted-foreground italic">
                    Belum ada data. Tambahkan item di bawah.
                  </div>
                )}

                {/* 📦 Daftar item (scroll jika >5) */}
                <div
                  className={`
                    space-y-4 transition-all duration-300
                    ${
                      itemCount > 5
                        ? "max-h-72 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-muted/50 scrollbar-track-transparent"
                        : ""
                    }
                  `}
                >
                  {fa.state.value.map((_, idx) => (
                    <div
                      key={idx}
                      className="grid gap-3 py-2 border-b last:border-none sm:grid-cols-[minmax(0,1fr)_minmax(120px,180px)_40px] grid-cols-1"
                    >
                      {/* 🏷️ Nama item */}
                      <form.Field name={`${name}.${idx}.name` as const}>
                        {(f: FieldApiLike<string>) => (
                          <FieldWrapper>
                            <FieldLabel
                              htmlFor={`${name}.${idx}.name`}
                              className="sr-only"
                            >
                              {headers[0]}
                            </FieldLabel>
                            <Input
                              id={`${name}.${idx}.name`}
                              value={f.state.value ?? ""}
                              onChange={(e) => f.handleChange(e.target.value)}
                              autoComplete="off"
                              className="h-10"
                              placeholder={placeholderName}
                            />
                            <FieldError
                              errors={
                                f.state.meta?.errors?.map((m) => ({
                                  message: m,
                                })) ?? []
                              }
                            />
                          </FieldWrapper>
                        )}
                      </form.Field>

                      {/* 💰 Nilai harga / biaya */}
                      <form.Field name={`${name}.${idx}.${numberKey}` as const}>
                        {(f: FieldApiLike<number | undefined>) => (
                          <FieldWrapper>
                            <FieldLabel
                              htmlFor={`${name}.${idx}.${numberKey}`}
                              className="sr-only"
                            >
                              {headers[1]}
                            </FieldLabel>
                            <Input
                              id={`${name}.${idx}.${numberKey}`}
                              type="text"
                              inputMode="numeric"
                              className="h-10 text-right tabular-nums"
                              placeholder={placeholderValue}
                              value={
                                f.state.value === 0
                                  ? ""
                                  : formatID(f.state.value)
                              }
                              onChange={(e) =>
                                f.handleChange(
                                  parseNumeric(e.currentTarget.value)
                                )
                              }
                            />
                            <FieldError
                              errors={
                                f.state.meta?.errors?.map((m) => ({
                                  message: m,
                                })) ?? []
                              }
                            />
                          </FieldWrapper>
                        )}
                      </form.Field>

                      {/* 🗑️ Tombol hapus */}
                      <div className="flex items-center justify-end">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => fa.removeValue(idx)}
                          aria-label={`Hapus baris ke-${idx + 1}`}
                          className="text-destructive hover:bg-destructive/10 transition"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          }}
        </form.Field>
      </div>

      {/* ➕ Tombol tambah item */}
      <form.Field name={name} mode="array">
        {(fa: FieldArrayApiLike<ItemOf<K>>) => (
          <Button
            type="button"
            onClick={() => {
              const newItem =
                numberKey === "price"
                  ? ({ name: "", price: 0 } as ItemOf<K>)
                  : ({ name: "", cost: 0 } as ItemOf<K>);
              fa.pushValue(newItem);
            }}
            className="inline-flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Tambah Item
          </Button>
        )}
      </form.Field>
    </section>
  );
});
