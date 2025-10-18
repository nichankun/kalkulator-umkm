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
            {(field: FieldApiLike<string | undefined>) => {
              const isInvalid = Boolean(field.state.meta?.errors?.length);
              return (
                <Field data-invalid={isInvalid}>
                  <div className="flex items-center gap-2">
                    <FieldLabel htmlFor={"bizName"}>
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
                    id={"bizName"}
                    value={field.state.value ?? ""}
                    onChange={(e) => field.handleChange(e.target.value)}
                    placeholder="Contoh: Bakso Awan Cerah"
                    aria-invalid={isInvalid}
                    autoComplete="off"
                  />
                  {isInvalid && (
                    <FieldError
                      errors={field.state.meta?.errors?.map((m) => ({
                        message: m,
                      }))}
                    />
                  )}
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
