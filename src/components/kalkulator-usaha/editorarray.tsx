"use client";

import * as React from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field as FieldWrapper, FieldError } from "@/components/ui/field";
import { useIsMobile } from "@/hooks/use-mobile";

import type { FormLike, FieldApiLike, FieldArrayApiLike } from "@/types/form";
import type { NilaiFormulir } from "@/lib/formschema";

/* 🧠 Format angka saat user mengetik */
const formatDisplay = (val: string) => {
  const raw = val.replace(/\./g, "").replace(/[^\d]/g, "");
  return raw ? Number(raw).toLocaleString("id-ID") : "";
};

/* 📊 Ambil semua key yang merupakan array dari NilaiFormulir */
type EditorArrayName = {
  [K in keyof NilaiFormulir]: NilaiFormulir[K] extends unknown[] ? K : never;
}[keyof NilaiFormulir];

/* 🧪 Ambil tipe item di dalam array berdasarkan key */
type EditorArrayItem<K extends EditorArrayName> =
  NilaiFormulir[K] extends (infer U)[] ? U : never;

type NumberKey = "price" | "cost";

export function EditorArray<K extends EditorArrayName>({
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
  const isMobile = useIsMobile();

  return (
    <div className="space-y-6">
      {/* 🧾 Judul Bagian */}
      <header className="space-y-1">
        <h3 className={`${isMobile ? "text-lg" : "text-xl"} font-semibold`}>
          {title}
        </h3>
        {subtitle && (
          <p
            className={`${
              isMobile ? "text-xs" : "text-sm"
            } text-muted-foreground leading-relaxed`}
          >
            {subtitle}
          </p>
        )}
      </header>

      {/* 📊 Daftar Item */}
      <div
        className={`rounded-xl border bg-muted/10 p-4 shadow-sm transition-all ${
          isMobile ? "overflow-x-visible" : "overflow-x-auto"
        }`}
      >
        {/* Header grid */}
        {!isMobile && (
          <div className="grid grid-cols-[minmax(0,1fr)_160px_40px] gap-3 items-center pb-2 border-b text-sm text-muted-foreground font-medium">
            <div>{headers[0]}</div>
            <div className="text-right">{headers[1]}</div>
            <div></div>
          </div>
        )}

        {/* 📱 Header untuk mobile */}
        {isMobile && (
          <div className="grid grid-cols-1 gap-2 pb-2 border-b text-xs font-semibold text-muted-foreground">
            <div>{headers[0]}</div>
            <div>{headers[1]}</div>
          </div>
        )}

        {/* 📍 Baris data */}
        <form.Field name={name} mode="array">
          {(fieldArray: FieldArrayApiLike<EditorArrayItem<K>>) => (
            <>
              {fieldArray.state.value.length === 0 && (
                <div className="col-span-3 py-6 text-sm text-center text-muted-foreground italic">
                  Belum ada data, tambahkan di bawah ini.
                </div>
              )}

              {fieldArray.state.value.map((_, idx) => (
                <div
                  key={idx}
                  className={`grid items-start py-3 border-b last:border-none rounded-lg transition-colors ${
                    isMobile
                      ? "grid-cols-1 gap-3 hover:bg-muted/10"
                      : "grid-cols-[minmax(0,1fr)_160px_40px] gap-3 hover:bg-muted/20"
                  }`}
                >
                  {/* 🏷️ Nama item */}
                  <form.Field name={`${name}.${idx}.name` as const}>
                    {(field: FieldApiLike<string>) => (
                      <FieldWrapper>
                        <Input
                          value={field.state.value ?? ""}
                          onChange={(e) => field.handleChange(e.target.value)}
                          placeholder="Contoh"
                          autoComplete="off"
                          className={`${isMobile ? "h-10 text-sm" : "h-10"}`}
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
                  <form.Field name={`${name}.${idx}.${numberKey}` as const}>
                    {(field: FieldApiLike<number | undefined>) => {
                      const current = field.state.value ?? "";
                      const valueAsString =
                        current === 0 || current === "" ? "" : String(current);

                      return (
                        <FieldWrapper>
                          <Input
                            type="text"
                            inputMode="numeric"
                            className={`text-right h-10 w-full ${
                              isMobile ? "text-sm" : ""
                            }`}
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
                  <div
                    className={`flex items-center ${
                      isMobile ? "justify-start mt-1" : "justify-end mt-2"
                    }`}
                  >
                    <button
                      type="button"
                      className={`inline-flex items-center justify-center rounded-md hover:bg-destructive/10 text-destructive transition-colors ${
                        isMobile ? "h-8 w-8" : "h-9 w-9"
                      }`}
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
        {(fieldArray: FieldArrayApiLike<EditorArrayItem<K>>) => (
          <Button
            type="button"
            variant="secondary"
            size={isMobile ? "sm" : "lg"}
            onClick={() => {
              const newItem =
                numberKey === "price"
                  ? ({ name: "", price: 0 } as EditorArrayItem<K>)
                  : ({ name: "", cost: 0 } as EditorArrayItem<K>);
              fieldArray.pushValue(newItem);
            }}
            className={`font-medium ${
              isMobile ? "w-full text-sm py-2" : "w-full sm:w-auto"
            }`}
          >
            <Plus className="mr-2 h-4 w-4" /> Tambah Baris Baru
          </Button>
        )}
      </form.Field>
    </div>
  );
}
