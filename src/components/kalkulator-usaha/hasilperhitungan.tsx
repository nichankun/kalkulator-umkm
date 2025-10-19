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

interface HasilPerhitunganProps {
  bizName: string;
  revenueMonthly: number;
  cogsMonthly: number;
  opexMonthly: number;
  netProfitMonthly: number;
  breakevenUnits: number;
  paybackMonths: number;
  monthlyUnits: number;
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

  // 🧠 Tentukan warna card berdasarkan isi conclusion
  const conclusionColor = React.useMemo(() => {
    if (conclusion.toLowerCase().includes("belum untung")) {
      return "bg-destructive/15 border-destructive text-red-600"; // 🔴 Merah
    }
    if (conclusion.toLowerCase().includes("menguntungkan")) {
      return "bg-blue-500/15 border-blue-500 text-blue-700"; // 🔵 Biru
    }
    if (
      conclusion.toLowerCase().includes("perlu waktu") ||
      conclusion.toLowerCase().includes("sangat lama")
    ) {
      return "bg-amber-400/15 border-amber-400 text-amber-700"; // 🟡 Kuning
    }
    return "bg-muted/30 border text-muted-foreground"; // fallback
  }, [conclusion]);

  return (
    <Card className="w-full h-full min-w-0 flex flex-col rounded-2xl p-5 md:p-6 shadow-sm">
      <CardHeader className="text-center space-y-1 pb-4">
        <CardTitle className="text-2xl font-semibold tracking-tight">
          Ringkasan
        </CardTitle>
        <div className="text-lg text-primary font-semibold truncate">
          {bizName || "Nama usaha belum diisi"}
        </div>
        <CardDescription className="text-xs text-muted-foreground">
          Hasil diperbarui otomatis saat kamu mengisi.
        </CardDescription>
      </CardHeader>

      <CardContent className="min-w-0 flex-1 flex flex-col gap-6 pt-1 px-1 sm:px-4">
        <div
          className={cn(
            "rounded-lg py-4 px-3 text-center border shadow-sm",
            netProfitMonthly > 0
              ? "bg-primary/10 border-primary/30 text-primary"
              : "bg-destructive/10 border-destructive/30 text-destructive"
          )}
        >
          <div className="text-[11px] text-foreground/80 mb-1 uppercase tracking-wide">
            Laba bersih / bulan
          </div>
          <div
            className="font-extrabold tracking-tight tabular-nums leading-tight"
            style={{ fontSize: "clamp(1.25rem, 1.2vw + 1rem, 2.5rem)" }}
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
          <KPIItem
            label="Operasional / bulan"
            value={formatRupiah(opexMonthly)}
          />
          <KPIItem label="Penjualan / bulan" value={safeMonthlyUnits} />
        </div>
        <div className="mt-2 w-full">
          <KPIItem label="Minimal untuk balik modal" value={safeBreakeven} />
        </div>
        <div className="mt-2 w-full">
          <KPIItem label="Waktu balik modal" value={safePayback} highlight />
        </div>

        {/* 💡 Bagian conclusion sekarang fleksibel warnanya */}
        <div
          className={cn(
            "mt-2 rounded-lg p-3 border text-sm md:text-base transition-colors duration-300",
            conclusionColor
          )}
        >
          {conclusion}
        </div>
      </CardContent>

      <CardFooter className="mt-auto border-t bg-muted/20 flex flex-col gap-1 rounded-b-lg text-muted-foreground px-3 sm:px-4 py-3 text-[11px] sm:text-xs">
        <div>Penjualan / bulan diambil dari target yang kamu isi.</div>
        <div>Waktu balik modal adalah estimasi pengembalian modal awal.</div>
      </CardFooter>
    </Card>
  );
}
