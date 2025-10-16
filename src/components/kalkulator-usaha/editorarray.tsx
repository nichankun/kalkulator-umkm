"use client";

import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field as FieldWrapper, FieldError } from "@/components/ui/field";

const formatDisplay = (val: string) => {
  const raw = val.replace(/\./g, "").replace(/[^\d]/g, "");
  if (!raw) return "";
  return Number(raw).toLocaleString("id-ID");
};

export function EditorArray({
  form,
  name,
  headers,
  numberKey,
  title,
  subtitle,
}: {
  form: any;
  name: "capitalItems" | "hppItems" | "opexItems";
  headers: [string, string];
  numberKey: "price" | "cost";
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="space-y-3">
      <div>
        <h3 className="font-semibold text-lg">{title}</h3>
        {subtitle && (
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        )}
      </div>

      <div className="overflow-x-auto rounded-xl border bg-muted/5 p-3">
        <div className="grid grid-cols-[minmax(0,1fr)_140px_40px] gap-2 items-center">
          <div className="text-sm font-medium text-muted-foreground">
            {headers[0]}
          </div>
          <div className="text-sm font-medium text-muted-foreground text-right">
            {headers[1]}
          </div>
          <div />

          <form.Field name={name} mode="array">
            {(fieldArray: any) => (
              <>
                {fieldArray.state.value.map((_: any, idx: number) => (
                  <div key={idx} className="contents">
                    {/* 🏷️ Nama Item */}
                    <div>
                      <form.Field name={`${name}.${idx}.name`}>
                        {(field: any) => (
                          <FieldWrapper>
                            <Input
                              value={field.state.value ?? ""}
                              onChange={(e) => {
                                field.handleChange(e.target.value);
                              }}
                              placeholder="Nama item"
                              autoComplete="off"
                            />
                            <FieldError errors={field.state.meta.errors} />
                          </FieldWrapper>
                        )}
                      </form.Field>
                    </div>

                    {/* 💸 Harga / Biaya realtime */}
                    <div>
                      <form.Field name={`${name}.${idx}.${numberKey}`}>
                        {(field: any) => {
                          const current = field.state.value ?? "";
                          const valueAsString =
                            current === 0 ? "" : String(current);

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

                                  // ✅ langsung trigger perubahan saat ngetik
                                  field.handleChange(num);

                                  // ✅ tetap tampilkan format ribuan realtime
                                  e.currentTarget.value =
                                    formatDisplay(display);
                                }}
                                placeholder="0"
                                autoComplete="off"
                              />
                              <FieldError errors={field.state.meta.errors} />
                            </FieldWrapper>
                          );
                        }}
                      </form.Field>
                    </div>

                    {/* 🗑️ Hapus baris */}
                    <div className="flex items-center justify-end">
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        onClick={() => fieldArray.removeValue(idx)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </>
            )}
          </form.Field>
        </div>
      </div>

      {/* ➕ Tambah baris */}
      <form.Field name={name} mode="array">
        {(fieldArray: any) => (
          <Button
            type="button"
            variant="secondary"
            onClick={() =>
              fieldArray.pushValue(
                numberKey === "price"
                  ? { name: "", price: 0 }
                  : { name: "", cost: 0 }
              )
            }
          >
            <Plus className="mr-2 h-4 w-4" /> Tambah Baris
          </Button>
        )}
      </form.Field>
    </div>
  );
}
