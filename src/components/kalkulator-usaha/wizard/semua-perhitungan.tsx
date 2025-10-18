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
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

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
  const isMobile = useIsMobile();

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
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const formAdapter: FormLike = {
    Field: form.Field as FormLike["Field"],
  };

  return (
    <section
      id="wizard"
      className={cn(
        "flex w-full mx-auto gap-8 items-stretch",
        isMobile ? "flex-col" : "md:flex-row"
      )}
    >
      {/* 🧠 Form Wizard */}
      <Card
        className={cn(
          "flex-1 h-full flex flex-col shadow-sm transition-all",
          isMobile ? "rounded-xl p-3" : "rounded-2xl p-6"
        )}
      >
        <CardHeader className={cn(isMobile ? "pb-3" : "pb-4")}>
          <CardTitle
            className={cn(isMobile ? "text-lg" : "text-2xl", "font-bold")}
          >
            Simulasi Perhitungan Usaha
          </CardTitle>
          <CardDescription
            className={cn(
              isMobile ? "text-sm" : "text-base",
              "text-muted-foreground leading-relaxed"
            )}
          >
            Ikuti langkah-langkah di bawah ini untuk menghitung kebutuhan modal,
            biaya produksi, dan estimasi keuntungan secara otomatis.
          </CardDescription>

          <div className="mt-4">
            <ProgressStepper step={tab} setStep={setTab} />
          </div>
        </CardHeader>

        <CardContent className="p-0 flex-1 flex flex-col">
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
              {/* 🔁 Tabs navigasi */}
              <div
                className={cn(
                  "overflow-x-auto scrollbar-hide -mx-2 px-2",
                  isMobile ? "mb-4" : "mb-6"
                )}
              >
                <TabsList
                  className={cn(
                    "flex min-w-max w-full space-x-2 rounded-lg bg-muted/40 p-1",
                    isMobile ? "text-xs" : "text-sm"
                  )}
                >
                  {STEP_KEYS.map((key) => (
                    <TabsTrigger
                      key={key}
                      value={key}
                      className={cn(
                        "flex-1 whitespace-nowrap rounded-md transition-all",
                        isMobile
                          ? "py-1 px-2 text-xs"
                          : "py-2 px-3 data-[state=open]:bg-background data-[state=open]:shadow-sm"
                      )}
                    >
                      {stepLabels[key]}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              {/* 📑 Isi tiap langkah */}
              <div className="flex-1">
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

            {/* 📌 Footer */}
            <CardFooter
              className={cn(
                "mt-8 flex flex-col gap-4",
                isMobile
                  ? "items-center text-center"
                  : "md:flex-row md:items-center md:justify-between"
              )}
            >
              <p
                className={cn(
                  "text-foreground leading-relaxed",
                  isMobile ? "text-xs" : "text-sm"
                )}
              >
                Semua perhitungan dilakukan langsung di perangkatmu — tidak ada
                data yang disimpan atau dikirim ke server.
              </p>

              <div
                className={cn(
                  "flex gap-2",
                  isMobile ? "w-full justify-center" : "w-auto justify-end"
                )}
              >
                <button
                  type="button"
                  onClick={resetForm}
                  className={cn(
                    "inline-flex items-center justify-center rounded-lg border px-4 py-2 font-medium text-muted-foreground hover:bg-muted transition",
                    isMobile ? "text-sm w-full" : "text-sm"
                  )}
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
        className={cn(
          "order-2 w-full flex flex-col h-full",
          isMobile ? "mt-4" : "mt-0 md:w-[50%] lg:w-[55%] xl:w-[60%]"
        )}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="flex-1 h-full flex">
          <HasilPerhitungan
            bizName={nilai.bizName}
            revenueMonthly={hasil.omzetBulanan}
            cogsMonthly={hasil.biayaProduksiBulanan}
            opexMonthly={hasil.biayaOpexBulanan}
            netProfitMonthly={hasil.labaBersihBulanan}
            breakevenUnits={hasil.titikBalik}
            paybackMonths={hasil.balikModalBulan}
          />
        </div>
      </motion.aside>
    </section>
  );
}
