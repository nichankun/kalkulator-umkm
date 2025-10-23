"use client";

import * as React from "react";
import { useMemo } from "react";
import { useDeepCompareMemo } from "use-deep-compare";
import { useForm, useStore } from "@tanstack/react-form";
import { RotateCcw } from "lucide-react";
import { motion } from "framer-motion";

import { usePersistedForm } from "@/hooks/usePersistedForm";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { ProgressStepper, type StepKey } from "./ProgressStepper";
import { PanduanModal } from "./panduanmodal";
import { nilaiAwal, skemaFormulir } from "@/lib/formschema";
import { hitungUsaha } from "@/lib/hitungusaha";
import { HasilPerhitungan } from "../hasilperhitungan";
import { StepIdentitas } from "./steps/StepIdentitas";
import { StepModalAwal } from "./steps/StepModalAwal";
import { StepOpex } from "./steps/StepOpex";
import { StepHpp } from "./steps/StepHpp";
import { StepHppLengkap } from "./steps/StepHppLengkap";
import { StepHargaTarget } from "./steps/StepHargaTarget";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import type { FormLike } from "@/types/form";

export function WizardPerhitungan() {
  const [showDialog, setShowDialog] = React.useState(false);
  const {
    data: persistedData,
    setData: saveData,
    resetData,
    isReady,
  } = usePersistedForm(nilaiAwal, "kalkulator-usaha-data", 2);

  /* 🧱 Form setup */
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

  /* 📦 State & Persistence */
  const values = useStore(form.store, (state) => state.values);
  const deferredValues = React.useDeferredValue(values);
  const prevValuesRef = React.useRef<string>("");

  React.useEffect(() => {
    if (!isReady) return;
    const stringified = JSON.stringify(deferredValues);
    if (stringified !== prevValuesRef.current) {
      prevValuesRef.current = stringified;
      saveData(deferredValues);
    }
  }, [deferredValues, saveData, isReady]);

  const nilai = deferredValues ?? persistedData;

  /* 🧮 Perhitungan utama */
  const hasil = useMemo(() => hitungUsaha(nilai), [nilai]);

  const [tab, setTab] = React.useState<StepKey>("step1");

  const resetForm = React.useCallback(() => {
    form.reset(nilaiAwal);
    resetData();
    setTab("step1");
  }, [form, resetData]);

  const formAdapter: FormLike = React.useMemo(
    () => ({ Field: form.Field as FormLike["Field"] }),
    [form.Field]
  );

  const disabledSteps: StepKey[] =
    !nilai.outputPerBatch || Number(nilai.outputPerBatch) < 1 ? ["step5"] : [];

  const [hppMode, setHppMode] = React.useState<"simple" | "pro">("simple");

  /* 💎 Optimized calculation (lint-safe & deep compare) */
  const hasilAktif = useDeepCompareMemo(() => {
    const baseNilai = { ...nilai };

    if (hppMode === "simple") {
      baseNilai.hppLengkap = [];
    } else {
      baseNilai.hppItems = [];
    }

    return hitungUsaha(baseNilai);
  }, [hppMode, nilai]);

  /* 🎨 Smooth transition for results */
  const hasilTransition = React.useDeferredValue(hasilAktif);

  return (
    <section id="wizard" className="min-w-0 w-full scroll-mt-20">
      <div className="grid gap-6 md:gap-8 md:grid-cols-[2fr_1fr] items-start">
        {/* 🧭 Left: Wizard Form */}
        <div className="min-w-0 flex flex-col h-full p-4 md:p-6">
          {/* Header */}
          <div className="pb-4 flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h1 className="text-xl md:text-2xl font-bold tracking-tight">
                  Simulasi Usaha
                </h1>
                <p className="text-sm md:text-base text-muted-foreground">
                  Isi data, hasil dihitung otomatis.
                </p>
              </div>
              <div className="flex-shrink-0">
                <PanduanModal />
              </div>
            </div>

            <ProgressStepper
              step={tab}
              setStep={setTab}
              disabledSteps={disabledSteps}
            />
          </div>

          {/* Form Body */}
          <form
            id="wizard-form"
            autoComplete="off"
            noValidate
            className="flex flex-col min-h-0"
          >
            <Tabs
              value={tab}
              onValueChange={(v) => setTab(v as StepKey)}
              className="flex-1 flex flex-col"
            >
              <div className="min-w-0 mt-6 space-y-8">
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

                {/* Step 4 - Pilihan HPP */}
                <TabsContent value="step4">
                  <div className="mb-6">
                    <Label className="font-medium text-sm text-muted-foreground">
                      Pilih jenis perhitungan HPP
                    </Label>
                    <RadioGroup
                      value={hppMode}
                      onValueChange={(v) => setHppMode(v as "simple" | "pro")}
                      className="flex gap-4 mt-2"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem id="simple" value="simple" />
                        <Label
                          htmlFor="simple"
                          className="cursor-pointer text-sm font-medium"
                        >
                          Sederhana
                        </Label>
                      </div>

                      <div className="flex items-center space-x-2">
                        <RadioGroupItem id="pro" value="pro" />
                        <Label
                          htmlFor="pro"
                          className="cursor-pointer text-sm font-medium"
                        >
                          Lengkap (Profesional)
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Animasi toggle antar mode */}
                  <motion.div
                    key={hppMode}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    {hppMode === "simple" ? (
                      <StepHpp
                        form={formAdapter}
                        totalHppPerBatch={hasilTransition.totalHppPerBatch}
                        hppPerUnit={hasilTransition.hppPerUnit}
                      />
                    ) : (
                      <StepHppLengkap
                        form={formAdapter}
                        totalHppPerBatch={hasilTransition.totalHppPerBatch}
                        hppPerUnit={hasilTransition.hppPerUnit}
                      />
                    )}
                  </motion.div>
                </TabsContent>

                <TabsContent value="step5">
                  <StepHargaTarget form={formAdapter} />
                </TabsContent>
              </div>
            </Tabs>

            {/* Footer */}
            <div className="sticky bottom-0 bg-background/90 backdrop-blur-sm border-t mt-10 pt-6 px-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 z-10">
              <p className="text-xs md:text-sm text-muted-foreground">
                💾 Data disimpan otomatis di perangkatmu.
              </p>

              <div className="flex gap-2 justify-end w-full sm:w-auto">
                <Button
                  type="button"
                  onClick={() => setShowDialog(true)}
                  className="self-end sm:self-auto"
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
            </div>
          </form>
        </div>

        {/* 📊 Right: Hasil Ringkasan */}
        <div className="min-w-0 order-2 md:order-none flex flex-col h-full min-h-[700px]">
          <HasilPerhitungan
            bizName={nilai.bizName}
            revenueMonthly={hasilTransition.omzetBulanan}
            cogsMonthly={hasilTransition.biayaProduksiBulanan}
            opexMonthly={hasilTransition.biayaOpexBulanan}
            netProfitMonthly={hasilTransition.labaBersihBulanan}
            breakevenUnits={hasilTransition.titikBalik}
            paybackMonths={hasilTransition.balikModalBulan}
            monthlyUnits={hasilTransition.monthlyUnits}
            hppMode={hppMode}
          />
        </div>
      </div>
    </section>
  );
}
