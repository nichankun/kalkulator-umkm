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
    <Card className="mx-auto mt-4 w-full max-w-screen-md lg:max-w-4xl rounded-2xl p-4 sm:p-6 shadow-sm">
      <CardHeader className="pb-2 sm:pb-4">
        <CardTitle className="text-lg sm:text-2xl font-semibold text-pretty">
          Identitas Usaha Kamu
        </CardTitle>
        <CardDescription className="text-sm sm:text-base text-foreground/80 leading-relaxed text-balance">
          Masukkan nama usaha atau produk kamu. Informasi ini akan muncul di
          hasil simulasi dan laporan agar hasilnya lebih{" "}
          <strong>personal dan relevan</strong>.
        </CardDescription>
      </CardHeader>

      <CardContent className="min-w-0 overflow-hidden space-y-4 sm:space-y-6">
        <TooltipProvider delayDuration={150}>
          <FieldGroup>
            <form.Field name={"bizName" satisfies keyof NilaiFormulir}>
              {(field: FieldApiLike<string | undefined>) => {
                const isInvalid = Boolean(field.state.meta?.errors?.length);
                const hintId = "bizName-hint";

                return (
                  <Field
                    data-invalid={isInvalid}
                    className="flex flex-col gap-2 min-w-0"
                  >
                    <div className="flex items-center justify-between">
                      <FieldLabel
                        htmlFor="bizName"
                        className="text-sm sm:text-base font-medium"
                      >
                        Nama Usaha atau Produk
                      </FieldLabel>

                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            type="button"
                            aria-describedby={hintId}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-full transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            <Info className="h-4 w-4 text-muted-foreground" />
                            <span className="sr-only">Bantuan: Nama usaha</span>
                          </button>
                        </TooltipTrigger>
                        <TooltipContent
                          side="top"
                          className="max-w-[240px] text-xs sm:text-sm leading-relaxed"
                        >
                          <p id={hintId}>
                            Nama ini akan tampil di ringkasan simulasi dan
                            laporan hasil perhitungan.
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </div>

                    <Input
                      id="bizName"
                      value={field.state.value ?? ""}
                      onChange={(e) => field.handleChange(e.target.value)}
                      onBlur={field.handleBlur}
                      placeholder="Contoh: Es Kopi Awan Cerah"
                      className="h-10 sm:h-11 text-base sm:text-lg rounded-lg"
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

                    <FieldDescription className="text-xs sm:text-sm text-primary font-semibold leading-relaxed">
                      Tips: Gunakan nama yang <strong>jelas</strong> dan{" "}
                      <strong>mudah diingat</strong> agar simulasi terasa lebih
                      profesional.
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
