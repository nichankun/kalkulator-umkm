"use client";

import * as React from "react";
import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";
import { ChevronRight, RotateCcw } from "lucide-react";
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
import { nilaiAwal, skemaFormulir, NilaiFormulir } from "@/lib/formschema";
import { formatRupiah } from "@/lib/idr";
import { HasilPerhitungan } from "../hasilperhitungan";
import { StepIdentitas } from "./steps/StepIdentitas";
import { StepModalAwal } from "./steps/StepModalAwal";
import { StepHpp } from "./steps/StepHpp";
import { StepHargaTarget } from "./steps/StepHargaTarget";
import { StepOpex } from "./steps/StepOpex";

const STORAGE_KEY = "starter-biz-calc";
const STEP_KEYS = ["step1", "step2", "step3", "step4", "step5"] as const;
type StepKey = (typeof STEP_KEYS)[number];

export function WizardPerhitungan() {
  const form = useForm({
    defaultValues: nilaiAwal,
    validators: {
      onSubmit: (values) => {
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
    onSubmit: async ({ value }) => {
      if (typeof window === "undefined") return;
      try {
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(value));
        toast("Perhitungan tersimpan sementara ✨", {
          position: "bottom-right",
        });
      } catch {
        toast.error("Gagal menyimpan ke sessionStorage");
      }
    },
  });

  const nilai = form.state.values;

  // 🧠 Perhitungan utama – logic tetap sama
  const totalModal = React.useMemo(
    () =>
      (nilai.capitalItems ?? []).reduce((a, b) => a + Number(b.price || 0), 0),
    [nilai.capitalItems]
  );
  const totalHppPerBatch = React.useMemo(
    () => (nilai.hppItems ?? []).reduce((a, b) => a + Number(b.cost || 0), 0),
    [nilai.hppItems]
  );
  const outputPerBatch = Math.max(1, Number(nilai.outputPerBatch) || 1);
  const hppPerUnit = totalHppPerBatch / outputPerBatch;
  const price = Number(nilai.price) || 0;
  const targetPerDay = Number(nilai.targetPerDay) || 0;
  const daysPerMonth = Number(nilai.daysPerMonth) || 0;

  const labaKotorPerUnit = Math.max(0, price - hppPerUnit);
  const unitPerBulan = targetPerDay * daysPerMonth;
  const omzetBulanan = unitPerBulan * price;
  const biayaOpexBulanan = React.useMemo(
    () => (nilai.opexItems ?? []).reduce((a, b) => a + Number(b.price || 0), 0),
    [nilai.opexItems]
  );
  const biayaProduksiBulanan = hppPerUnit * unitPerBulan;
  const labaBersihBulanan = Math.max(
    0,
    omzetBulanan - biayaProduksiBulanan - biayaOpexBulanan
  );
  const titikBalik =
    labaKotorPerUnit <= 0
      ? Number.POSITIVE_INFINITY
      : Math.ceil((totalModal + biayaOpexBulanan) / labaKotorPerUnit);
  const balikModalBulan =
    labaBersihBulanan <= 0
      ? Number.POSITIVE_INFINITY
      : Number((totalModal / labaBersihBulanan).toFixed(1));

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = skemaFormulir.safeParse(JSON.parse(raw));
    if (parsed.success) form.reset(parsed.data);
  }, []);

  const [tab, setTab] = React.useState<StepKey>("step1");

  return (
    <section className="flex flex-col-reverse gap-8 md:flex-row md:items-start">
      <div className="flex-1 space-y-6">
        <Card className="w-full">
          <CardHeader>
            <CardTitle>🧭 Wizard Perhitungan</CardTitle>
            <CardDescription>
              Isi langkah-langkah di bawah. Hasilnya muncul otomatis di kanan.
            </CardDescription>
            <ProgressStepper step={tab} setStep={setTab} />
          </CardHeader>

          <CardContent>
            <form
              id="wizard-form"
              onSubmit={(e) => {
                e.preventDefault();
                form.handleSubmit();
              }}
              autoComplete="off"
              noValidate
            >
              <Tabs
                value={tab}
                onValueChange={(v) => setTab(v as StepKey)}
                className="w-full"
              >
                {/* ✅ Pindahkan TabsList ke sini */}
                <TabsList className="flex overflow-x-auto rounded-lg bg-muted/40 p-1 text-sm mb-4">
                  {[
                    { key: "step1", label: "1. Nama Usaha", icon: "🏁" },
                    { key: "step2", label: "2. Modal Awal", icon: "💼" },
                    { key: "step3", label: "3. HPP", icon: "🧪" },
                    { key: "step4", label: "4. Harga & Target", icon: "📈" },
                    { key: "step5", label: "5. Operasional", icon: "⚙️" },
                  ].map((t) => (
                    <TabsTrigger
                      key={t.key}
                      value={t.key}
                      className="min-w-max flex-1 whitespace-nowrap transition-all data-[state=open]:bg-background data-[state=open]:shadow-sm"
                    >
                      <span aria-hidden>{t.icon}</span>
                      <span className="sr-only sm:not-sr-only">{t.label}</span>
                    </TabsTrigger>
                  ))}
                </TabsList>

                <TabsContent value="step1">
                  <StepIdentitas form={form} />
                </TabsContent>
                <TabsContent value="step2">
                  <StepModalAwal form={form} totalModal={totalModal} />
                </TabsContent>
                <TabsContent value="step3">
                  <StepHpp
                    form={form}
                    totalHppPerBatch={totalHppPerBatch}
                    hppPerUnit={hppPerUnit}
                  />
                </TabsContent>
                <TabsContent value="step4">
                  <StepHargaTarget form={form} />
                </TabsContent>
                <TabsContent value="step5">
                  <StepOpex form={form} biayaOpexBulanan={biayaOpexBulanan} />
                </TabsContent>
              </Tabs>

              <CardFooter className="mt-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="text-sm text-muted-foreground">
                  Semua perhitungan terjadi di perangkatmu. Privasi aman. 🔒
                </div>
                <div className="flex w-full gap-2 md:w-auto">
                  <button
                    type="button"
                    onClick={() => form.reset(nilaiAwal)}
                    className="btn-outline flex items-center"
                  >
                    <RotateCcw className="mr-2 h-4 w-4" /> Ulangi
                  </button>
                  <button
                    type="submit"
                    form="wizard-form"
                    className="btn-primary flex items-center"
                  >
                    Simpan Sesi <ChevronRight className="ml-2 h-4 w-4" />
                  </button>
                </div>
              </CardFooter>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Aside */}
      <motion.aside
        className="w-full space-y-4 md:sticky md:top-24 md:w-[340px]"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        <HasilPerhitungan
          bizName={nilai.bizName}
          revenueMonthly={omzetBulanan}
          cogsMonthly={biayaProduksiBulanan}
          opexMonthly={biayaOpexBulanan}
          netProfitMonthly={labaBersihBulanan}
          breakevenUnits={titikBalik}
          paybackMonths={balikModalBulan}
        />
      </motion.aside>
    </section>
  );
}
