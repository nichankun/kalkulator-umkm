"use client";

import * as React from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field as FieldWrapper, FieldError } from "@/components/ui/field";

const formatDisplay = (val: string) => {
  const raw = val.replace(/\./g, "").replace(/[^\d]/g, "");
  return raw ? Number(raw).toLocaleString("id-ID") : "";
};

type FieldState<V> = {
  value: V;
  meta?: { errors?: string[] };
};

type FieldApiLike<V> = {
  state: FieldState<V>;
  handleChange: (value: V) => void;
};

type FieldArrayApiLike<T> = {
  state: { value: T[] };
  removeValue: (index: number) => void;
  pushValue: (item: T) => void;
};

type FieldComponent = (<V>(props: {
  name: string;
  children: (field: FieldApiLike<V>) => React.ReactNode;
}) => React.ReactElement) &
  (<T>(props: {
    name: string;
    mode: "array";
    children: (fa: FieldArrayApiLike<T>) => React.ReactNode;
  }) => React.ReactElement);

type FormLike = { Field: FieldComponent };

type CapitalItem = { name: string; price: number };
type HppItem = { name: string; cost: number };
type OpexItem = { name: string; price: number };
type EditorArrayItem = CapitalItem | HppItem | OpexItem;

type EditorArrayName = "capitalItems" | "hppItems" | "opexItems";
type NumberKey = "price" | "cost";

export function EditorArray({
  form,
  name,
  headers,
  numberKey,
  title,
  subtitle,
}: {
  form: FormLike;
  name: EditorArrayName;
  headers: [string, string];
  numberKey: NumberKey;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="space-y-6">
      {/* 🧾 Judul Bagian */}
      <header className="space-y-1">
        <h3 className="font-semibold text-lg sm:text-xl">{title}</h3>
        {subtitle && (
          <p className="text-sm text-muted-foreground leading-relaxed">
            {subtitle}
          </p>
        )}
      </header>

      {/* 📊 Daftar Item */}
      <div className="overflow-x-auto rounded-xl border bg-muted/10 p-4 shadow-sm">
        {/* Header grid */}
        <div className="hidden sm:grid sm:grid-cols-[minmax(0,1fr)_160px_40px] gap-3 items-center pb-2 border-b text-xs sm:text-sm text-muted-foreground font-medium">
          <div>{headers[0]}</div>
          <div className="text-right">{headers[1]}</div>
          <div></div>
        </div>

        {/* 📱 Header khusus mobile */}
        <div className="grid grid-cols-1 gap-2 sm:hidden pb-2 border-b text-xs font-semibold text-muted-foreground">
          <div>{headers[0]}</div>
          <div>{headers[1]}</div>
        </div>

        {/* Baris data */}
        <form.Field name={name} mode="array">
          {(fieldArray: FieldArrayApiLike<EditorArrayItem>) => (
            <>
              {fieldArray.state.value.length === 0 && (
                <div className="col-span-3 py-6 text-sm text-center text-muted-foreground italic">
                  Belum ada data, tambahkan di bawah ini.
                </div>
              )}

              {fieldArray.state.value.map((_, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_160px_40px] gap-3 items-start py-3 border-b last:border-none hover:bg-muted/20 rounded-lg transition-colors"
                >
                  {/* 🏷️ Nama item */}
                  <form.Field name={`${name}.${idx}.name`}>
                    {(field: FieldApiLike<string | undefined>) => (
                      <FieldWrapper>
                        <Input
                          value={field.state.value ?? ""}
                          onChange={(e) => field.handleChange(e.target.value)}
                          placeholder="Contoh: Mesin Penggiling"
                          autoComplete="off"
                          className="h-10 w-full"
                        />
                        <FieldError
                          errors={field.state.meta?.errors?.map((err) => ({
                            message: err,
                          }))}
                        />
                      </FieldWrapper>
                    )}
                  </form.Field>

                  {/* 💸 Harga / Biaya */}
                  <form.Field name={`${name}.${idx}.${numberKey}`}>
                    {(field: FieldApiLike<number | undefined>) => {
                      const current = field.state.value ?? "";
                      const valueAsString =
                        current === 0 || current === "" ? "" : String(current);

                      return (
                        <FieldWrapper>
                          <Input
                            type="text"
                            inputMode="numeric"
                            className="text-right h-10 w-full"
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
                              field.handleChange(num);
                              e.currentTarget.value = formatDisplay(display);
                            }}
                            placeholder="0"
                            autoComplete="off"
                          />
                          <FieldError
                            errors={field.state.meta?.errors?.map((err) => ({
                              message: err,
                            }))}
                          />
                        </FieldWrapper>
                      );
                    }}
                  </form.Field>

                  {/* 🗑️ Tombol hapus */}
                  <div className="flex items-center justify-end mt-2 sm:mt-0">
                    <button
                      type="button"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-destructive/10 text-destructive transition-colors"
                      onClick={() => fieldArray.removeValue(idx)}
                      aria-label={`Hapus baris ${idx + 1}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}
        </form.Field>
      </div>

      {/* ➕ Tombol Tambah */}
      <form.Field name={name} mode="array">
        {(fieldArray: FieldArrayApiLike<EditorArrayItem>) => (
          <Button
            type="button"
            variant="secondary"
            size="lg"
            onClick={() => {
              const newItem: EditorArrayItem =
                numberKey === "price"
                  ? { name: "", price: 0 }
                  : { name: "", cost: 0 };
              fieldArray.pushValue(newItem);
            }}
            className="w-full sm:w-auto font-medium"
          >
            <Plus className="mr-2 h-4 w-4" /> Tambah Baris Baru
          </Button>
        )}
      </form.Field>
    </div>
  );
}
