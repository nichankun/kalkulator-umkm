"use client";

import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field as FieldWrapper, FieldError } from "@/components/ui/field";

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
                    <div>
                      <form.Field name={`${name}.${idx}.name`}>
                        {(field: any) => (
                          <FieldWrapper>
                            <Input
                              value={field.state.value ?? ""}
                              onChange={(e) =>
                                field.handleChange(e.target.value)
                              }
                              onBlur={field.handleBlur}
                              placeholder="Nama item"
                              autoComplete="off"
                            />
                            <FieldError errors={field.state.meta.errors} />
                          </FieldWrapper>
                        )}
                      </form.Field>
                    </div>

                    <div>
                      <form.Field name={`${name}.${idx}.${numberKey}`}>
                        {(field: any) => (
                          <FieldWrapper>
                            <Input
                              type="number"
                              inputMode="numeric"
                              min={0}
                              value={Number(field.state.value ?? 0)}
                              onChange={(e) =>
                                field.handleChange(Number(e.target.value || 0))
                              }
                              onBlur={field.handleBlur}
                              className="text-right"
                            />
                            <FieldError errors={field.state.meta.errors} />
                          </FieldWrapper>
                        )}
                      </form.Field>
                    </div>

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
