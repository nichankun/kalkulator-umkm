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

type FieldState<V> = {
  value: V;
  meta?: { errors?: string[]; isTouched?: boolean };
};

type FieldApiLike<V> = {
  state: FieldState<V>;
  handleChange: (value: V) => void;
  handleBlur?: () => void;
};

type FieldComponent = <V>(props: {
  name: string;
  children: (field: FieldApiLike<V>) => React.ReactNode;
}) => React.ReactElement;

type FormLike = { Field: FieldComponent };

export function StepIdentitas({ form }: { form: FormLike }) {
  return (
    <Card className="mt-4 shadow-sm sm:rounded-2xl">
      <CardHeader className="pb-1">
        <CardTitle className="text-lg sm:text-xl font-semibold">
          Identitas Usaha Kamu
        </CardTitle>
        <CardDescription className="text-base text-muted-foreground leading-relaxed">
          Masukkan nama usaha atau produk kamu. Informasi ini akan muncul di
          hasil simulasi dan laporan agar hasilnya lebih{" "}
          <strong>personal dan relevan</strong>.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        <TooltipProvider delayDuration={150}>
          <FieldGroup>
            <form.Field name="bizName">
              {(field: FieldApiLike<string | undefined>) => {
                const isInvalid = Boolean(field.state.meta?.errors?.length);
                const hintId = "bizName-hint";

                return (
                  <Field
                    data-invalid={isInvalid}
                    className="flex flex-col gap-2 sm:gap-3"
                  >
                    <div className="flex items-center justify-between">
                      <FieldLabel
                        htmlFor="bizName"
                        className="font-medium text-sm sm:text-base"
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
                      className="h-11 text-base sm:text-lg rounded-lg"
                      aria-invalid={isInvalid || undefined}
                      aria-describedby={hintId}
                      autoComplete="off"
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
