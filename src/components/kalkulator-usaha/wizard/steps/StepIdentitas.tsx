"use client";

// Disable ESLint untuk baris spesifik jika diperlukan
/* eslint-disable @typescript-eslint/no-explicit-any */

import * as React from "react";
import { Info } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
  FieldDescription,
} from "@/components/ui/field";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function StepIdentitas({ form }: { form: any }) {
  return (
    <Card className="border-dashed mt-4">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">📛 Identitas Usaha</CardTitle>
        <CardDescription>
          Isi nama usahamu agar simulasi lebih relevan.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <FieldGroup>
          <form.Field name="bizName">
            {(field: any) => {
              // Ganti FieldApi dengan any, dengan disable ESLint
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <div className="flex items-center gap-2">
                    <FieldLabel htmlFor={field.name}>
                      Nama Usaha / Produk
                    </FieldLabel>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button
                          type="button"
                          aria-label="Bantuan nama usaha"
                          className="inline-flex"
                        >
                          <Info className="h-4 w-4 text-muted-foreground" />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent side="top">
                        Nama akan tampil di kartu ringkasan & hasil.
                      </TooltipContent>
                    </Tooltip>
                  </div>

                  <Input
                    id={field.name}
                    value={field.state.value ?? ""}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    placeholder="Contoh: Bakso Awan Cerah"
                    aria-invalid={isInvalid}
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                  <FieldDescription>
                    Tips: Nama yang jelas bikin simulasi lebih personal.
                  </FieldDescription>
                </Field>
              );
            }}
          </form.Field>
        </FieldGroup>
      </CardContent>
    </Card>
  );
}

/* eslint-enable @typescript-eslint/no-explicit-any */
