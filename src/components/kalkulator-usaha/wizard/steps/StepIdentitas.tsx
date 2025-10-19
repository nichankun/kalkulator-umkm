"use client";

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
  TooltipProvider,
} from "@/components/ui/tooltip";
import type { FormLike, FieldApiLike } from "@/types/form";
import type { NilaiFormulir } from "@/lib/formschema";

export function StepIdentitas({ form }: { form: FormLike }) {
  return (
    <Card className="mx-auto mt-4 w-full max-w-screen-md lg:max-w-4xl rounded-2xl p-5 md:p-6 shadow-sm">
      <CardHeader className="pb-3 md:pb-4">
        <CardTitle className="text-xl md:text-2xl font-semibold tracking-tight">
          Data Usaha
        </CardTitle>
        <CardDescription className="text-sm md:text-base text-muted-foreground">
          Tulis nama usaha/produk. Dipakai di ringkasan.
        </CardDescription>
      </CardHeader>

      <CardContent className="min-w-0 space-y-4 md:space-y-6">
        <TooltipProvider delayDuration={120}>
          <FieldGroup>
            <form.Field name={"bizName" satisfies keyof NilaiFormulir}>
              {(field: FieldApiLike<string | undefined>) => {
                const isInvalid = Boolean(field.state.meta?.errors?.length);
                const hintId = "bizName-hint";
                return (
                  <Field
                    data-invalid={isInvalid}
                    className="flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between">
                      <FieldLabel htmlFor="bizName" className="font-medium">
                        Nama usaha / produk
                      </FieldLabel>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            type="button"
                            aria-describedby={hintId}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-full hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            <Info className="h-4 w-4 text-muted-foreground" />
                            <span className="sr-only">Bantuan</span>
                          </button>
                        </TooltipTrigger>
                        <TooltipContent
                          side="top"
                          className="max-w-[260px] text-sm"
                        >
                          <p id={hintId}>
                            Nama ini tampil di hasil perhitungan.
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </div>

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

                    <FieldDescription className="text-sm text-muted-foreground">
                      Pilih nama yang singkat dan jelas.
                    </FieldDescription>
                  </Field>
                );
              }}
            </form.Field>
          </FieldGroup>
        </TooltipProvider>
      </CardContent>
    </Card>
  );
}
