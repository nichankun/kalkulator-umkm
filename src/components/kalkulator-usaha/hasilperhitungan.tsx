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

  // 🧠 Kesimpulan awam otomatis
  const conclusion = React.useMemo(() => {
    if (netProfitMonthly <= 0) {
      return "⚠️ Usaha ini belum menghasilkan laba. Coba evaluasi harga jual atau tekan biaya produksi.";
    }
    if (paybackMonths !== Number.POSITIVE_INFINITY && paybackMonths < 12) {
      return "💸 Usaha ini menguntungkan dan bisa balik modal relatif cepat 🚀";
    }
    return "📈 Usaha ini menguntungkan, tapi butuh waktu lebih lama untuk balik modal.";
  }, [netProfitMonthly, paybackMonths]);

  return (
    <Card className="shadow-sm hover:shadow-md transition-all duration-200 border-muted/40 text-sm">
      {/* 🧭 Header */}
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold flex items-center gap-2">
          💡 Ringkasan Usaha
        </CardTitle>
        <div className="text-primary font-medium truncate text-sm">
          {bizName || "(Belum diisi)"}
        </div>
        <CardDescription className="text-xs text-muted-foreground">
          Hasil diperbarui otomatis ✏️
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-3 pt-1">
        {/* 💰 Highlight utama */}
        <div className="rounded-md bg-primary/5 py-2 text-center">
          <div className="text-[11px] text-muted-foreground">
            Laba Bersih / Bulan
          </div>
          <div className="text-lg font-bold text-primary">
            {formatRupiah(netProfitMonthly)}
          </div>
        </div>

        {/* 📊 Semua statistik utama dalam grid */}
        <div className="grid grid-cols-2 gap-2">
          <StatItem label="Omzet" value={formatRupiah(revenueMonthly)} />
          <StatItem label="HPP / Bulan" value={formatRupiah(cogsMonthly)} />
          <StatItem label="Opex" value={formatRupiah(opexMonthly)} />
          <StatItem
            label="Target Terjual (balik modal)"
            value={safeBreakeven}
            small
          />
          <StatItem label="Waktu Balik Modal" value={safePayback} small />
        </div>

        {/* 📊 Kesimpulan awam */}
        <div className="mt-3 rounded-md bg-muted/30 p-3 text-xs text-muted-foreground leading-relaxed border">
          {conclusion}
        </div>
      </CardContent>

      {/* 📘 Footer edukatif */}
      <CardFooter className="border-t bg-muted/20 px-3 py-2 text-[11px] text-muted-foreground flex flex-col gap-0.5 leading-relaxed">
        <div>
          📌 <strong>Target Terjual (balik modal)</strong> = jumlah minimal
          produk yang harus dijual supaya modal awal kembali.
        </div>
        <div>
          ⏳ <strong>Waktu Balik Modal</strong> = waktu yang dibutuhkan sampai
          modal usaha kamu kembali dari keuntungan bersih.
        </div>
      </CardFooter>
    </Card>
  );
}

/* 📊 Komponen KPI serbaguna - compact */
function StatItem({
  label,
  value,
  small = false,
}: {
  label: string;
  value: string;
  small?: boolean;
}) {
  return (
    <div className="rounded-md border bg-card p-2 text-center hover:bg-muted/30 transition-colors">
      <div className="text-[11px] text-muted-foreground mb-0.5">{label}</div>
      <div
        className={`${
          small ? "text-sm" : "text-[15px]"
        } font-semibold text-foreground break-words leading-snug`}
      >
        {value}
      </div>
    </div>
  );
}
