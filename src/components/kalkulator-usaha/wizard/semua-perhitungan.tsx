"use client";

import * as React from "react";
import { useDeferredValue, useMemo } from "react";
import { useForm } from "@tanstack/react-form";
import { RotateCcw } from "lucide-react";
import { usePersistedForm } from "@/hooks/usePersistedForm";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProgressStepper, type StepKey } from "./ProgressStepper";

import { nilaiAwal, skemaFormulir } from "@/lib/formschema";
import { hitungUsaha } from "@/lib/hitungusaha";
import { HasilPerhitungan } from "../hasilperhitungan";

import { StepIdentitas } from "./steps/StepIdentitas";
import { StepModalAwal } from "./steps/StepModalAwal";
import { StepOpex } from "./steps/StepOpex";
import { StepHpp } from "./steps/StepHpp";
import { StepHargaTarget } from "./steps/StepHargaTarget";

import type { FormLike } from "@/types/form";

const STEP_KEYS = ["step1", "step2", "step3", "step4", "step5"] as const;
const STEP_LABELS: Record<StepKey, string> = {
  step1: "Identitas Usaha",
  step2: "Modal Awal",
  step3: "Biaya Operasional",
  step4: "Biaya Produksi (HPP)",
  step5: "Harga & Target",
};

export function WizardPerhitungan() {
  // Form init dengan validator Zod via safeParse (edge-safe, no runtime crash)
  const form = useForm({
    defaultValues: nilaiAwal,
    validators: {
      onChange: (values) => {
        const parsed = skemaFormulir.safeParse(values);
        if (parsed.success) return;
        const errors: Record<string, string[]> = {};
        for (const issue of parsed.error.issues) {
          const key = issue.path.join(".");
          (errors[key] ||= []).push(issue.message);
        }
        return errors;
      },
    },
  });

  // subscribe ke store → realtime, super ringan
  const nilai = React.useSyncExternalStore(
    form.store.subscribe,
    () => form.state.values,
    () => nilaiAwal
  );

  // Hindari rerender beruntun saat user mengetik cepat
  const nilaiDeferred = useDeferredValue(nilai);
  const hasil = useMemo(() => hitungUsaha(nilaiDeferred), [nilaiDeferred]);

  const [tab, setTab] = React.useState<StepKey>("step1");

  const resetForm = () => {
    form.reset(nilaiAwal);
    setTab("step1");
    try {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {}
  };

  // Adapter agar komponen step tetap tip-top dengan tipe minimal
  const formAdapter: FormLike = React.useMemo(
    () => ({ Field: form.Field as FormLike["Field"] }),
    [form.Field]
  );

  return (
    <section id="wizard" className="min-w-0 w-full">
      <div className="grid gap-6 md:gap-8 md:grid-cols-[2fr_1fr] items-stretch">
        {/* Kiri: Form wizard */}
        <Card className="min-w-0 flex flex-col h-full rounded-2xl shadow-sm p-4 sm:p-6">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg sm:text-2xl font-bold">
              Simulasi Perhitungan Usaha
            </CardTitle>
            <CardDescription className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Isi data usaha kamu, hasilnya dihitung otomatis dan realtime.
            </CardDescription>
            <div className="mt-4">
              <ProgressStepper step={tab} setStep={setTab} />
            </div>
          </CardHeader>

          <CardContent className="min-w-0 p-0 flex-1 flex flex-col">
            <form
              id="wizard-form"
              autoComplete="off"
              noValidate
              className="h-full flex flex-col"
            >
              <Tabs
                value={tab}
                onValueChange={(v) => setTab(v as StepKey)}
                className="w-full flex-1 flex flex-col"
              >
                <div className="-mx-2 px-2 mb-4 sm:mb-6 overflow-x-auto scrollbar-hide">
                  <TabsList className="flex min-w-max w-full space-x-2 rounded-lg bg-muted/40 p-1 text-xs sm:text-sm">
                    {STEP_KEYS.map((key) => (
                      <TabsTrigger
                        key={key}
                        value={key}
                        className="flex-1 whitespace-nowrap rounded-md transition-all py-1.5 sm:py-2 px-2 sm:px-3 data-[state=open]:bg-background data-[state=open]:shadow-sm"
                      >
                        {STEP_LABELS[key]}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </div>

                <div className="min-w-0 flex-1">
                  <TabsContent value="step1">
                    <StepIdentitas form={formAdapter} />
                  </TabsContent>
                  <TabsContent value="step2">
                    <StepModalAwal
                      form={formAdapter}
                      totalModal={hasil.totalModal}
                    />
                  </TabsContent>
                  <TabsContent value="step3">
                    <StepOpex
                      form={formAdapter}
                      biayaOpexBulanan={hasil.biayaOpexBulanan}
                    />
                  </TabsContent>
                  <TabsContent value="step4">
                    <StepHpp
                      form={formAdapter}
                      totalHppPerBatch={hasil.totalHppPerBatch}
                      hppPerUnit={hasil.hppPerUnit}
                    />
                  </TabsContent>
                  <TabsContent value="step5">
                    <StepHargaTarget form={formAdapter} />
                  </TabsContent>
                </div>
              </Tabs>

              <CardFooter className="mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
                  Data diproses lokal di perangkatmu. Tidak ada yang dikirim ke
                  server.
                </p>
                <div className="flex gap-2 w-full md:w-auto md:justify-end">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex items-center justify-center rounded-lg border px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-muted transition"
                  >
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Ulangi dari Awal
                  </button>
                </div>
              </CardFooter>
            </form>
          </CardContent>
        </Card>

        {/* Kanan: Ringkasan */}
        <div className="min-w-0 order-2 md:order-none flex flex-col h-full min-h-[700px]">
          <HasilPerhitungan
            bizName={nilai.bizName}
            revenueMonthly={hasil.omzetBulanan}
            cogsMonthly={hasil.biayaProduksiBulanan}
            opexMonthly={hasil.biayaOpexBulanan}
            netProfitMonthly={hasil.labaBersihBulanan}
            breakevenUnits={hasil.titikBalik}
            paybackMonths={hasil.balikModalBulan}
            monthlyUnits={hasil.monthlyUnits}
          />
        </div>
      </div>
    </section>
  );
}
