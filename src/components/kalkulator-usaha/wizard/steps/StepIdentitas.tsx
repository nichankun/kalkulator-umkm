// src/components/kalkulator-usaha/wizard/StepIdentitas.tsx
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
import type { NilaiFormulir } from "@/lib/formschema";

export function StepIdentitas({ form }: { form: FormLike }) {
  return (
    <section className="mx-auto mt-4 w-full max-w-screen-md lg:max-w-4xl px-4">
      <p className="mb-4 text-sm md:text-base text-muted-foreground">
        Tulis nama usaha/produk. Dipakai di ringkasan.
      </p>

      <div className="min-w-0 space-y-4 md:space-y-6">
        <FieldGroup>
          <form.Field name={"bizName" satisfies keyof NilaiFormulir}>
            {(field: FieldApiLike<string | undefined>) => {
              const isInvalid = Boolean(field.state.meta?.errors?.length);
              const hintId = "bizName-hint";

              return (
                <Field data-invalid={isInvalid} className="flex flex-col gap-2">
                  <FieldLabel htmlFor="bizName" className="font-medium">
                    Nama usaha / produk
                  </FieldLabel>

                  <Input
                    id="bizName"
                    value={field.state.value ?? ""}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    placeholder="Contoh: Es Kopi Awan"
                    className="h-11 text-base rounded-lg"
                    aria-invalid={isInvalid || undefined}
                    aria-describedby={hintId}
                    autoComplete="off"
                    autoFocus
                  />

                  {isInvalid && (
                    <FieldError
                      errors={
                        field.state.meta?.errors?.map((m) => ({
                          message: m,
                        })) ?? []
                      }
                    />
                  )}

                  <FieldDescription
                    id={hintId}
                    className="text-sm text-muted-foreground"
                  >
                    Pilih nama yang singkat dan jelas.
                  </FieldDescription>
                </Field>
              );
            }}
          </form.Field>
        </FieldGroup>
      </div>
    </section>
  );
}
