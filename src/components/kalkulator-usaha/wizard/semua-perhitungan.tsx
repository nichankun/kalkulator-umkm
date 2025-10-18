"use client";

import * as React from "react";
import { useForm } from "@tanstack/react-form";
import { RotateCcw } from "lucide-react";
import { motion } from "framer-motion";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProgressStepper } from "./ProgressStepper";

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
type StepKey = (typeof STEP_KEYS)[number];

const stepLabels: Record<StepKey, string> = {
  step1: "Identitas Usaha",
  step2: "Modal Awal",
  step3: "Biaya Operasional",
  step4: "Biaya Produksi (HPP)",
  step5: "Harga & Target",
};

export function WizardPerhitungan() {
  const form = useForm({
    defaultValues: nilaiAwal,
    validators: {
      onChange: (values) => {
        const parsed = skemaFormulir.safeParse(values);
        if (parsed.success) return;
        const errors: Record<string, string[]> = {};
        parsed.error.issues.forEach((issue) => {
          const key = issue.path.join(".");
          (errors[key] ||= []).push(issue.message);
        });
        return errors;
      },
    },
  });

  const nilai = React.useSyncExternalStore(
    form.store.subscribe,
    () => form.state.values,
    () => nilaiAwal
  );

  const hasil = React.useMemo(() => hitungUsaha(nilai), [nilai]);
  const [tab, setTab] = React.useState<StepKey>("step1");

  const resetForm = () => {
    form.reset(nilaiAwal);
    setTab("step1");
  };

  // ✅ adaptor eksplisit (lebih aman dari pada `as unknown as`)
  const formAdapter: FormLike = {
    Field: form.Field as FormLike["Field"],
  };

  return (
    <section
      id="wizard"
      className="flex flex-col gap-8 md:flex-row md:items-start w-full max-w-full"
    >
      {/* 🧠 Form Wizard */}
      <Card className="w-full max-w-full shadow-sm sm:rounded-2xl p-3 md:p-4">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg sm:text-2xl font-bold">
            Simulasi Perhitungan Usaha
          </CardTitle>
          <CardDescription className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Ikuti langkah-langkah di bawah ini untuk menghitung kebutuhan modal,
            biaya produksi, dan estimasi keuntungan secara otomatis.
          </CardDescription>

          <div className="mt-4">
            <ProgressStepper step={tab} setStep={setTab} />
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <form id="wizard-form" autoComplete="off" noValidate>
            <Tabs
              value={tab}
              onValueChange={(v) => setTab(v as StepKey)}
              className="w-full"
            >
              {/* 🔁 Tabs navigasi */}
              <div className="overflow-x-auto scrollbar-hide -mx-2 px-2 mb-6">
                <TabsList className="flex min-w-max w-full space-x-2 rounded-lg bg-muted/40 p-1 text-xs sm:text-sm">
                  {STEP_KEYS.map((key) => (
                    <TabsTrigger
                      key={key}
                      value={key}
                      className="flex-1 whitespace-nowrap rounded-md transition-all data-[state=open]:bg-background data-[state=open]:shadow-sm"
                    >
                      {stepLabels[key]}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              {/* Isi tiap langkah */}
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
            </Tabs>

            {/* Footer */}
            <CardFooter className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <p className="text-xs sm:text-sm text-foreground leading-relaxed text-center md:text-left">
                Semua perhitungan dilakukan langsung di perangkatmu — tidak ada
                data yang disimpan atau dikirim ke server.
              </p>

              <div className="flex w-full md:w-auto justify-center md:justify-end gap-2">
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

      {/* 📊 Ringkasan Hasil */}
      <motion.aside
        className="w-full md:sticky md:top-24 md:w-[480px] lg:w-[540px] xl:w-[580px] mt-6 md:mt-0 order-2 md:order-2"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <HasilPerhitungan
          bizName={nilai.bizName}
          revenueMonthly={hasil.omzetBulanan}
          cogsMonthly={hasil.biayaProduksiBulanan}
          opexMonthly={hasil.biayaOpexBulanan}
          netProfitMonthly={hasil.labaBersihBulanan}
          breakevenUnits={hasil.titikBalik}
          paybackMonths={hasil.balikModalBulan}
        />
      </motion.aside>
    </section>
  );
}
