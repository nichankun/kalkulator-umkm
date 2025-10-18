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

interface HasilPerhitunganProps {
  bizName: string;
  revenueMonthly: number;
  cogsMonthly: number;
  opexMonthly: number;
  netProfitMonthly: number;
  breakevenUnits: number;
  paybackMonths: number;
}

export function HasilPerhitungan({
  bizName,
  revenueMonthly,
  cogsMonthly,
  opexMonthly,
  netProfitMonthly,
  breakevenUnits,
  paybackMonths,
}: HasilPerhitunganProps) {
  const safeBreakeven = Number.isFinite(breakevenUnits)
    ? `${breakevenUnits.toLocaleString("id-ID")} unit`
    : "—";

  const safePayback = Number.isFinite(paybackMonths)
    ? `${Math.ceil(paybackMonths).toLocaleString("id-ID")} bulan`
    : "—";

  const conclusion = React.useMemo(() => {
    if (netProfitMonthly <= 0) {
      return "⚠️ Usaha ini belum menghasilkan laba. Pertimbangkan untuk menaikkan harga jual atau mengurangi biaya produksi.";
    }
    if (paybackMonths !== Number.POSITIVE_INFINITY && paybackMonths < 12) {
      return "💸 Usaha ini menguntungkan dan bisa balik modal dalam waktu relatif cepat.";
    }
    return "📈 Usaha ini sudah untung, namun butuh waktu lebih lama untuk mencapai balik modal.";
  }, [netProfitMonthly, paybackMonths]);

  return (
    <Card className="w-full mx-auto shadow-sm sm:rounded-2xl transition-all duration-300">
      {/* 🧭 Header */}
      <CardHeader className="pb-2 text-center space-y-1">
        <CardTitle className="text-lg sm:text-xl font-semibold">
          Ringkasan Perhitungan
        </CardTitle>
        <div className="text-primary font-bold truncate text-base sm:text-lg">
          {bizName || "Nama usaha belum diisi"}
        </div>
        <CardDescription className="text-xs text-muted-foreground">
          Hasil diperbarui otomatis saat kamu mengisi simulasi.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6 pt-1 px-3 sm:px-4">
        {/* 💰 Laba utama */}
        <div className="rounded-lg bg-primary/5 py-4 px-3 text-center border shadow-sm">
          <div className="text-[11px] sm:text-xs text-muted-foreground mb-1 uppercase tracking-wide">
            Laba Bersih / Bulan
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
            {formatRupiah(netProfitMonthly)}
          </div>
        </div>

        {/* 📊 Statistik utama */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 w-full">
          <StatItem label="Omzet" value={formatRupiah(revenueMonthly)} />
          <StatItem label="HPP / Bulan" value={formatRupiah(cogsMonthly)} />
          <StatItem label="Opex / Bulan" value={formatRupiah(opexMonthly)} />
          <StatItem label="Target Penjualan" value={safeBreakeven} />
        </div>

        {/* ⏱️ Estimasi waktu balik modal */}
        <div className="mt-2 w-full">
          <StatItem label="Waktu Balik Modal" value={safePayback} />
        </div>

        {/* 📈 Kesimpulan */}
        <div className="mt-4 rounded-lg bg-muted/30 p-3 text-xs sm:text-sm text-muted-foreground leading-relaxed border shadow-sm">
          {conclusion}
        </div>
      </CardContent>

      {/* 📘 Footer edukatif */}
      <CardFooter className="border-t bg-muted/20 px-3 sm:px-4 py-3 text-[11px] sm:text-xs text-muted-foreground flex flex-col gap-1 leading-relaxed rounded-b-lg">
        <div>
          🎯 <strong>Target Penjualan</strong> adalah jumlah minimal produk yang
          perlu dijual untuk mengembalikan modal awal.
        </div>
        <div>
          ⏳ <strong>Waktu Balik Modal</strong> adalah estimasi berapa lama
          modal awal kembali dari laba bersih bulanan.
        </div>
      </CardFooter>
    </Card>
  );
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border bg-card p-2 sm:p-3 text-center hover:bg-muted/40 transition-colors shadow-sm w-full min-w-0">
      <div className="text-[11px] sm:text-xs text-muted-foreground mb-1 font-medium leading-tight">
        {label}
      </div>
      <div className="text-sm sm:text-base font-bold text-foreground break-words leading-snug tabular-nums">
        {value}
      </div>
    </div>
  );
}
