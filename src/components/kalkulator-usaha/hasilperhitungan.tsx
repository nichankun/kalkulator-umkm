// src/components/kalkulator-usaha/hasilperhitungan.tsx
"use client";

import * as React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { formatRupiah } from "@/lib/idr";
import { KPIItem } from "./kpiitem";
import { cn } from "@/lib/utils";
import { PDFRingkasan } from "@/components/pdf/pdfringkasan";
import type { NilaiFormulir } from "@/lib/formschema";
interface HasilPerhitunganProps {
  bizName: string;
  revenueMonthly: number;
  cogsMonthly: number;
  opexMonthly: number;
  netProfitMonthly: number;
  breakevenUnits: number;
  paybackMonths: number;
  monthlyUnits: number;
  hppMode?: "simple" | "pro";
  nilai: NilaiFormulir;
}

const fmtID = (n: number) => new Intl.NumberFormat("id-ID").format(n);

export function HasilPerhitungan({
  bizName,
  revenueMonthly,
  cogsMonthly,
  opexMonthly,
  netProfitMonthly,
  breakevenUnits,
  paybackMonths,
  monthlyUnits,
  hppMode = "simple",
  nilai,
}: HasilPerhitunganProps) {
  const safeBreakeven = Number.isFinite(breakevenUnits)
    ? `${fmtID(Math.max(0, Math.round(breakevenUnits)))} unit`
    : "—";
  const safeMonthlyUnits =
    monthlyUnits > 0 ? `${fmtID(monthlyUnits)} unit` : "—";

  const safePayback = React.useMemo(() => {
    if (!Number.isFinite(paybackMonths)) return "—";
    if (paybackMonths > 1200) return "Lebih dari 100 tahun";
    if (paybackMonths > 60)
      return `${fmtID(Math.ceil(paybackMonths))} bulan (~${(
        paybackMonths / 12
      ).toFixed(1)} tahun)`;
    return `${fmtID(Math.ceil(paybackMonths))} bulan`;
  }, [paybackMonths]);

  const conclusion = React.useMemo(() => {
    if (!Number.isFinite(netProfitMonthly) || netProfitMonthly <= 0)
      return "Belum untung. Coba naikkan harga atau kurangi biaya.";
    if (Number.isFinite(paybackMonths) && paybackMonths < 12)
      return "Menguntungkan dan balik modal relatif cepat.";
    if (paybackMonths > 1200)
      return "Tetap untung, tetapi balik modalnya sangat lama.";
    return "Sudah untung, perlu waktu lebih lama untuk balik modal.";
  }, [netProfitMonthly, paybackMonths]);

  const conclusionColor = React.useMemo(() => {
    const lc = conclusion.toLowerCase();
    if (lc.includes("belum untung"))
      return "bg-destructive/10 border-destructive/30 text-destructive";
    if (lc.includes("menguntungkan"))
      return "bg-primary/10 border-primary/30 text-primary";
    if (lc.includes("perlu waktu") || lc.includes("sangat lama"))
      return "bg-amber-100 border-amber-300 text-amber-800";
    return "bg-muted/30 border text-muted-foreground";
  }, [conclusion]);

  const hppLabel =
    hppMode === "pro" ? "HPP Lengkap (Profesional)" : "HPP Sederhana";

  return (
    <Card className="w-full h-full min-w-0 flex flex-col rounded-2xl shadow-md border border-border/50 backdrop-blur-sm">
      <CardHeader className="text-center space-y-1 pb-4">
        <CardTitle className="text-2xl font-bold tracking-tight">
          Ringkasan Usaha
        </CardTitle>

        <div className="text-lg text-primary font-semibold truncate">
          {bizName || "Nama usaha belum diisi"}
        </div>

        <CardDescription className="text-xs text-muted-foreground">
          Hasil diperbarui otomatis saat kamu mengisi data.
          <br />
          <span className="italic text-foreground/70">({hppLabel})</span>
        </CardDescription>
      </CardHeader>

      <CardContent className="min-w-0 flex-1 flex flex-col gap-6 px-4 pb-6">
        <div
          className={cn(
            "rounded-xl py-5 px-4 text-center border transition-colors duration-300",
            netProfitMonthly > 0
              ? "bg-primary/10 border-primary/30 text-primary"
              : "bg-destructive/10 border-destructive/30 text-destructive"
          )}
        >
          <div className="text-[11px] text-foreground/70 mb-1 uppercase tracking-wide">
            Laba Bersih / Bulan
          </div>
          <div
            className="font-extrabold tracking-tight tabular-nums leading-tight"
            style={{ fontSize: "clamp(1.5rem, 1.2vw + 1.2rem, 2.5rem)" }}
          >
            {formatRupiah(netProfitMonthly)}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <KPIItem label="Omzet / bulan" value={formatRupiah(revenueMonthly)} />
          <KPIItem
            label="Produksi (HPP) / bulan"
            value={formatRupiah(cogsMonthly)}
          />
          <KPIItem label="Biaya / bulan" value={formatRupiah(opexMonthly)} />
          <KPIItem label="Penjualan / bulan" value={safeMonthlyUnits} />
        </div>

        <div className="space-y-2 mt-2">
          <KPIItem label="Minimal untuk balik modal" value={safeBreakeven} />
          <KPIItem label="Waktu balik modal" value={safePayback} highlight />
        </div>

        <div
          className={cn(
            "mt-4 rounded-xl p-4 border text-sm md:text-base font-medium text-center leading-relaxed transition-colors duration-300",
            conclusionColor
          )}
        >
          {conclusion}
        </div>
        {/* 🧾 Tambahkan PDF di dalam hasil */}
        <div className="pt-4 mt-2 border-t flex justify-center animate-in fade-in-50 duration-300">
          <PDFRingkasan nilai={nilai} />
        </div>
      </CardContent>

      <CardFooter className="mt-auto border-t bg-muted/20 flex flex-col gap-1 rounded-b-2xl text-muted-foreground px-4 py-3 text-[11px] sm:text-xs">
        <div>Penjualan per bulan diambil dari target yang kamu isi.</div>
        <div>Waktu balik modal adalah estimasi pengembalian modal awal.</div>
      </CardFooter>
    </Card>
  );
}
