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
import { KPIItem } from "@/components/kalkulator-usaha/kpiitem";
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
  // 🎯 Titik impas (unit)
  const safeBreakeven = Number.isFinite(breakevenUnits)
    ? `${fmtID(Math.max(0, Math.round(breakevenUnits)))} unit`
    : "—";

  // 📦 Penjualan per bulan
  const safeMonthlyUnits =
    monthlyUnits > 0 ? `${fmtID(monthlyUnits)} unit` : "—";

  // ⏳ Waktu balik modal → ditampilkan lebih manusiawi
  const safePayback = (() => {
    if (!Number.isFinite(paybackMonths)) return "—";
    if (paybackMonths > 1200) return "Lebih dari 100 tahun 😬";
    if (paybackMonths > 60)
      return `${fmtID(Math.ceil(paybackMonths))} bulan (~${(
        paybackMonths / 12
      ).toFixed(1)} tahun)`;
    return `${fmtID(Math.ceil(paybackMonths))} bulan`;
  })();

  // 🧠 Kesimpulan dinamis
  const conclusion = React.useMemo(() => {
    if (!Number.isFinite(netProfitMonthly) || netProfitMonthly <= 0) {
      return "⚠️ Usaha ini belum menghasilkan laba. Pertimbangkan menaikkan harga atau memangkas biaya produksi/operasional.";
    }
    if (Number.isFinite(paybackMonths) && paybackMonths < 12) {
      return "💸 Usaha menguntungkan dan berpotensi balik modal dalam waktu relatif cepat.";
    }
    if (paybackMonths > 1200) {
      return "🪫 Usaha tetap untung, tapi waktu balik modalnya sangat lama. Pertimbangkan menaikkan margin keuntungan.";
    }
    return "📈 Usaha sudah untung, namun membutuhkan waktu lebih lama untuk balik modal.";
  }, [netProfitMonthly, paybackMonths]);

  return (
    <Card className="w-full h-full min-w-0 flex flex-col rounded-2xl p-6 shadow-sm">
      <CardHeader className="text-center space-y-1 pb-4">
        <CardTitle className="text-2xl font-semibold text-pretty">
          Ringkasan Perhitungan
        </CardTitle>
        <div className="text-lg text-primary font-bold truncate">
          {bizName || "Nama usaha belum diisi"}
        </div>
        <CardDescription className="text-xs text-muted-foreground">
          Hasil diperbarui otomatis saat kamu mengisi simulasi.
        </CardDescription>
      </CardHeader>

      <CardContent className="min-w-0 flex-1 flex flex-col gap-6 pt-1 px-1 sm:px-4">
        <div
          className={cn(
            "rounded-lg py-4 px-3 text-center border shadow-sm transition-colors",
            netProfitMonthly > 0
              ? "bg-primary/10 border-primary/30 text-primary"
              : "bg-destructive/10 border-destructive/30 text-destructive"
          )}
        >
          <div className="text-[11px] text-foreground/80 mb-1 uppercase tracking-wide">
            Laba Bersih / Bulan
          </div>
          <div
            className="font-extrabold tracking-tight tabular-nums break-words w-full mx-auto leading-tight"
            style={{ fontSize: "clamp(1.25rem, 1.2vw + 1rem, 2.5rem)" }}
          >
            {formatRupiah(netProfitMonthly)}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
          <KPIItem label="Omzet" value={formatRupiah(revenueMonthly)} />
          <KPIItem label="HPP / Bulan" value={formatRupiah(cogsMonthly)} />
          <KPIItem label="Opex / Bulan" value={formatRupiah(opexMonthly)} />
          <KPIItem label="Penjualan / Bulan" value={safeMonthlyUnits} />
          <KPIItem label="Titik Impas" value={safeBreakeven} />
        </div>

        <div className="mt-2 w-full">
          <KPIItem label="Waktu Balik Modal" value={safePayback} highlight />
        </div>

        <div className="mt-2 rounded-lg bg-muted/30 p-3 border shadow-sm leading-relaxed text-muted-foreground text-sm sm:text-base">
          {conclusion}
        </div>
      </CardContent>

      <CardFooter className="mt-auto border-t bg-muted/20 flex flex-col gap-1 leading-relaxed rounded-b-lg text-muted-foreground px-3 sm:px-4 py-3 text-[11px] sm:text-xs">
        <div>
          📦 <strong>Penjualan / Bulan</strong> adalah jumlah unit yang
          diproduksi dan dijual tiap bulan berdasarkan target kamu.
        </div>
        <div>
          🎯 <strong>Titik Impas</strong> menunjukkan jumlah unit minimal yang
          perlu dijual agar balik modal.
        </div>
        <div>
          ⏳ <strong>Waktu Balik Modal</strong> adalah estimasi berapa lama
          modal awal kembali dari laba bersih bulanan.
        </div>
      </CardFooter>
    </Card>
  );
}
