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
import { StepHpp } from "./steps/StepHpp";
import { StepHargaTarget } from "./steps/StepHargaTarget";
import { StepOpex } from "./steps/StepOpex";

const STEP_KEYS = ["step1", "step2", "step3", "step4", "step5"] as const;
type StepKey = (typeof STEP_KEYS)[number];

const stepLabels = {
  step1: { label: "1. Identitas Usaha", icon: "📛" },
  step2: { label: "2. Modal Awal", icon: "💼" },
  step3: { label: "3. Biaya Operasional", icon: "⚙️" },
  step4: { label: "4. Biaya Produksi (HPP)", icon: "🧪" },
  step5: { label: "5. Harga & Target", icon: "📈" },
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

  return (
    <section
      id="wizard"
      className="flex flex-col-reverse gap-10 md:flex-row md:items-start"
    >
      {/* 🧠 Form Wizard */}

      <Card className="w-full shadow-sm sm:rounded-2xl p-2 md:p-4">
        <CardHeader className="pb-4">
          <CardTitle className="text-xl sm:text-2xl font-bold flex items-center gap-2">
            🧭 Simulasi Perhitungan Usaha
          </CardTitle>
          <CardDescription className="text-base text-muted-foreground leading-relaxed">
            Isi langkah-langkah di bawah ini untuk menghitung kebutuhan modal,
            biaya produksi, dan estimasi keuntungan secara otomatis 💡
          </CardDescription>

          <ProgressStepper step={tab} setStep={setTab} />
        </CardHeader>

        <CardContent>
          <form id="wizard-form" autoComplete="off" noValidate>
            <Tabs
              value={tab}
              onValueChange={(v) => setTab(v as StepKey)}
              className="w-full"
            >
              {/* 🔁 Tabs */}
              <TabsList className="flex overflow-x-auto rounded-lg bg-muted/40 p-1 text-sm mb-6 scrollbar-hide">
                {STEP_KEYS.map((key) => (
                  <TabsTrigger
                    key={key}
                    value={key}
                    className="min-w-max flex-1 whitespace-nowrap rounded-md transition-all data-[state=open]:bg-background data-[state=open]:shadow-sm"
                  >
                    <span aria-hidden>{stepLabels[key].icon}</span>
                    <span className="hidden sm:inline">
                      {stepLabels[key].label}
                    </span>
                  </TabsTrigger>
                ))}
              </TabsList>

              <TabsContent value="step1">
                <StepIdentitas form={form as any} />
              </TabsContent>
              <TabsContent value="step2">
                <StepModalAwal
                  form={form as any}
                  totalModal={hasil.totalModal}
                />
              </TabsContent>
              <TabsContent value="step3">
                <StepOpex
                  form={form as any}
                  biayaOpexBulanan={hasil.biayaOpexBulanan}
                />
              </TabsContent>
              <TabsContent value="step4">
                <StepHpp
                  form={form as any}
                  totalHppPerBatch={hasil.totalHppPerBatch}
                  hppPerUnit={hasil.hppPerUnit}
                />
              </TabsContent>
              <TabsContent value="step5">
                <StepHargaTarget form={form as any} />
              </TabsContent>
            </Tabs>

            <CardFooter className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="text-sm text-muted-foreground leading-relaxed">
                💡 Semua perhitungan dilakukan langsung di perangkatmu. Tidak
                perlu login atau menyimpan data.
              </div>

              <div className="flex w-full md:w-auto gap-2">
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
        className="w-full md:sticky md:top-24 md:w-[480px] lg:w-[540px] xl:w-[580px]"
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
