"use client";

import * as React from "react";
import { useDeferredValue, useMemo } from "react";
import { useForm } from "@tanstack/react-form";
import { RotateCcw } from "lucide-react";
import { usePersistedForm } from "@/hooks/usePersistedForm";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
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
import { Button } from "@/components/ui/button";
import type { FormLike } from "@/types/form";
import { cn } from "@/lib/utils";

const STEP_KEYS = ["step1", "step2", "step3", "step4", "step5"] as const;
const STEP_LABELS: Record<StepKey, string> = {
  step1: "Identitas",
  step2: "Modal Awal",
  step3: "Biaya Bulanan",
  step4: "HPP",
  step5: "Harga & Target",
};

export function WizardPerhitungan() {
  const [showDialog, setShowDialog] = React.useState(false);

  const {
    data: persistedData,
    setData: saveData,
    resetData,
  } = usePersistedForm(nilaiAwal);

  const form = useForm({
    defaultValues: persistedData,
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

  React.useEffect(() => {
    const unsubscribe = form.store.subscribe(() => {
      const currentValues = form.state.values;
      saveData(currentValues);
    });
    return unsubscribe;
  }, [form.store, saveData]);

  const nilai = React.useSyncExternalStore(
    form.store.subscribe,
    () => form.state.values,
    () => persistedData
  );
  const nilaiDeferred = useDeferredValue(nilai);
  const hasil = useMemo(() => hitungUsaha(nilaiDeferred), [nilaiDeferred]);
  const [tab, setTab] = React.useState<StepKey>("step1");

  const resetForm = () => {
    form.reset(nilaiAwal);
    resetData();
    setTab("step1");
  };

  const formAdapter: FormLike = React.useMemo(
    () => ({ Field: form.Field as FormLike["Field"] }),
    [form.Field]
  );

  return (
    <section id="wizard" className="min-w-0 w-full scroll-mt-20">
      <div className="grid gap-6 md:gap-8 md:grid-cols-[2fr_1fr] items-stretch">
        {/* Form */}
        <Card className="min-w-0 flex flex-col h-full rounded-2xl shadow-sm p-5 md:p-6">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl md:text-2xl font-bold tracking-tight">
              Simulasi Usaha
            </CardTitle>
            <CardDescription className="text-sm md:text-base text-muted-foreground">
              Isi data. Hasil dihitung otomatis.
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
                <div className="-mx-2 px-2 mb-4 md:mb-6 overflow-x-auto scrollbar-hide">
                  <TabsList className="flex min-w-max w-full gap-1 rounded-lg bg-muted/40 p-1 text-xs md:text-sm">
                    {STEP_KEYS.map((key) => {
                      const disabled =
                        key === "step5" &&
                        (!nilai.outputPerBatch ||
                          Number(nilai.outputPerBatch) < 1);
                      return (
                        <TabsTrigger
                          key={key}
                          value={key}
                          disabled={disabled}
                          className={cn(
                            "flex-1 whitespace-nowrap rounded-md py-1.5 md:py-2 px-2 md:px-3 data-[state=open]:bg-background data-[state=open]:shadow-sm",
                            disabled && "opacity-50 cursor-not-allowed"
                          )}
                        >
                          {STEP_LABELS[key]}
                        </TabsTrigger>
                      );
                    })}
                  </TabsList>
                  {!nilai.outputPerBatch && (
                    <p className="text-xs text-amber-600 mt-2 px-2">
                      Isi jumlah produk per batch untuk lanjut ke Harga &
                      Target.
                    </p>
                  )}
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
                <p className="text-xs md:text-sm text-muted-foreground">
                  Data disimpan lokal di perangkatmu.
                </p>
                <div className="flex gap-2 w-full md:w-auto md:justify-end">
                  <Button
                    type="button"
                    variant="destructive"
                    onClick={() => setShowDialog(true)}
                  >
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Reset
                  </Button>

                  <Dialog open={showDialog} onOpenChange={setShowDialog}>
                    <DialogContent className="max-w-sm">
                      <DialogHeader>
                        <DialogTitle>Reset semua data?</DialogTitle>
                        <DialogDescription>
                          Ini akan menghapus semua isian dan mengembalikan
                          formulir ke awal.
                        </DialogDescription>
                      </DialogHeader>

                      <DialogFooter className="flex gap-2 justify-end">
                        <Button
                          type="button"
                          variant="ghost"
                          onClick={() => setShowDialog(false)}
                          className="text-muted-foreground"
                        >
                          Batal
                        </Button>
                        <Button
                          type="button"
                          variant="destructive"
                          onClick={() => {
                            resetForm();
                            setShowDialog(false);
                          }}
                        >
                          Ya, reset sekarang
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardFooter>
            </form>
          </CardContent>
        </Card>

        {/* Ringkasan */}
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
