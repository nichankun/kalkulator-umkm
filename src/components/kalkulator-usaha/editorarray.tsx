"use client";

import * as React from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field as FieldWrapper, FieldError } from "@/components/ui/field";

const formatDisplay = (val: string) => {
  const raw = val.replace(/\./g, "").replace(/[^\d]/g, "");
  if (!raw) return "";
  return Number(raw).toLocaleString("id-ID");
};

// ✅ Tipe field state sederhana (sesuai TanStack Form)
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
    <div className="space-y-4">
      {/* 🧾 Judul tabel */}
      <div>
        <h3 className="font-semibold text-lg">{title}</h3>
        {subtitle && (
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        )}
      </div>

      {/* 📊 Tabel daftar item */}
      <div className="overflow-x-auto rounded-xl border bg-muted/5 p-3">
        <div className="grid grid-cols-[minmax(0,1fr)_160px_40px] gap-3 items-center">
          <div className="text-sm font-medium text-muted-foreground">
            {headers[0]}
          </div>
          <div className="text-sm font-medium text-muted-foreground text-right">
            {headers[1]}
          </div>
          <div />

          <form.Field name={name} mode="array">
            {(fieldArray: FieldArrayApiLike<EditorArrayItem>) => (
              <>
                {fieldArray.state.value.length === 0 && (
                  <div className="col-span-3 text-sm text-muted-foreground italic">
                    Belum ada item, tambah satu 👇
                  </div>
                )}
                {fieldArray.state.value.map((_, idx) => (
                  <div key={idx} className="contents">
                    {/* 🏷️ Nama Item */}
                    <div>
                      <form.Field name={`${name}.${idx}.name`}>
                        {(field: FieldApiLike<string | undefined>) => (
                          <FieldWrapper>
                            <Input
                              value={field.state.value ?? ""}
                              onChange={(e) =>
                                field.handleChange(e.target.value)
                              }
                              placeholder="Nama item"
                              autoComplete="off"
                            />
                            <FieldError
                              errors={field.state.meta?.errors?.map((err) => ({
                                message: err,
                              }))}
                            />
                          </FieldWrapper>
                        )}
                      </form.Field>
                    </div>

                    {/* 💸 Harga / Biaya */}
                    <div>
                      <form.Field name={`${name}.${idx}.${numberKey}`}>
                        {(field: FieldApiLike<number | undefined>) => {
                          const current = field.state.value ?? "";
                          const valueAsString =
                            current === 0 || current === ""
                              ? ""
                              : String(current);

                          return (
                            <FieldWrapper>
                              <Input
                                type="text"
                                inputMode="numeric"
                                className="text-right"
                                value={
                                  valueAsString
                                    ? Number(valueAsString).toLocaleString(
                                        "id-ID"
                                      )
                                    : ""
                                }
                                onChange={(e) => {
                                  const display = e.currentTarget.value;
                                  const raw = display
                                    .replace(/\./g, "")
                                    .replace(/[^\d]/g, "");
                                  const num = raw ? Number(raw) : undefined;
                                  field.handleChange(num);
                                  e.currentTarget.value =
                                    formatDisplay(display);
                                }}
                                placeholder="0"
                                autoComplete="off"
                              />
                              <FieldError
                                errors={field.state.meta?.errors?.map(
                                  (err) => ({
                                    message: err,
                                  })
                                )}
                              />
                            </FieldWrapper>
                          );
                        }}
                      </form.Field>
                    </div>

                    {/* 🗑️ Hapus Baris */}
                    <div className="flex items-center justify-end">
                      <button
                        type="button"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-muted"
                        onClick={() => fieldArray.removeValue(idx)}
                        aria-label="Hapus baris"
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
      </div>

      {/* ➕ Tambah Baris */}
      <form.Field name={name} mode="array">
        {(fieldArray: FieldArrayApiLike<EditorArrayItem>) => (
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              const newItem: EditorArrayItem =
                numberKey === "price"
                  ? { name: "", price: 0 }
                  : { name: "", cost: 0 };
              fieldArray.pushValue(newItem);
            }}
            className="w-full md:w-auto"
          >
            <Plus className="mr-2 h-4 w-4" /> Tambah Baris
          </Button>
        )}
      </form.Field>
    </div>
  );
}
