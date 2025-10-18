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

// ✅ pakai tipe global & schema
import type { FormLike, FieldApiLike } from "@/types/form";
import type { NilaiFormulir } from "@/lib/formschema";
import { useIsMobile } from "@/hooks/use-mobile";

export function StepIdentitas({ form }: { form: FormLike }) {
  const isMobile = useIsMobile();

  return (
    <Card
      className={`mt-4 shadow-sm transition-all ${
        isMobile ? "mx-2 rounded-xl p-4" : "mx-auto max-w-4xl rounded-2xl p-6"
      }`}
    >
      <CardHeader className={`${isMobile ? "pb-2" : "pb-4"}`}>
        <CardTitle
          className={`${isMobile ? "text-lg" : "text-2xl"} font-semibold`}
        >
          Identitas Usaha Kamu
        </CardTitle>
        <CardDescription
          className={`${
            isMobile ? "text-sm" : "text-base"
          } text-foreground/80 leading-relaxed`}
        >
          Masukkan nama usaha atau produk kamu. Informasi ini akan muncul di
          hasil simulasi dan laporan agar hasilnya lebih{" "}
          <strong>personal dan relevan</strong>.
        </CardDescription>
      </CardHeader>

      <CardContent className={`${isMobile ? "space-y-4" : "space-y-6"}`}>
        <TooltipProvider delayDuration={150}>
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
                      <FieldLabel
                        htmlFor="bizName"
                        className={`${
                          isMobile ? "text-sm" : "text-base"
                        } font-medium`}
                      >
                        Nama Usaha atau Produk
                      </FieldLabel>

                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            type="button"
                            aria-describedby={hintId}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-full hover:bg-muted transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
                      className={`rounded-lg ${
                        isMobile ? "h-10 text-base" : "h-11 text-lg"
                      }`}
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
                      className={`${
                        isMobile ? "text-xs" : "text-sm"
                      } text-primary font-semibold leading-relaxed`}
                    >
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
