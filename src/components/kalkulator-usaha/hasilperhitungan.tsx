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
import { useIsMobile } from "@/hooks/use-mobile";

interface HasilPerhitunganProps {
  bizName: string;
  revenueMonthly: number;
  cogsMonthly: number;
  opexMonthly: number;
  netProfitMonthly: number;
  breakevenUnits: number;
  paybackMonths: number;
}

const formatNumber = (val: number) =>
  new Intl.NumberFormat("id-ID").format(val);

export function HasilPerhitungan({
  bizName,
  revenueMonthly,
  cogsMonthly,
  opexMonthly,
  netProfitMonthly,
  breakevenUnits,
  paybackMonths,
}: HasilPerhitunganProps) {
  const isMobile = useIsMobile();

  const safeBreakeven = Number.isFinite(breakevenUnits)
    ? `${formatNumber(breakevenUnits)} unit`
    : "—";

  const safePayback = Number.isFinite(paybackMonths)
    ? `${formatNumber(Math.ceil(paybackMonths))} bulan`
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
    <Card
      className={cn(
        "w-full mx-auto shadow-sm transition-all duration-300",
        isMobile
          ? "rounded-xl p-4 mt-4 mx-2"
          : "rounded-2xl p-6 mt-6 max-w-4xl sticky top-24"
      )}
    >
      {/* 🧭 Header */}
      <CardHeader
        className={cn("text-center space-y-1", isMobile ? "pb-2" : "pb-4")}
      >
        <CardTitle
          className={cn(isMobile ? "text-lg" : "text-2xl", "font-semibold")}
        >
          Ringkasan Perhitungan
        </CardTitle>
        <div
          className={cn(
            isMobile ? "text-base" : "text-lg",
            "text-primary font-bold truncate"
          )}
        >
          {bizName || "Nama usaha belum diisi"}
        </div>
        <CardDescription
          className={cn(
            isMobile ? "text-[11px]" : "text-xs",
            "text-muted-foreground"
          )}
        >
          Hasil diperbarui otomatis saat kamu mengisi simulasi.
        </CardDescription>
      </CardHeader>

      <CardContent className={cn("space-y-6 pt-1", isMobile ? "px-1" : "px-4")}>
        {/* 💰 Laba utama */}
        <div
          className={cn(
            "rounded-lg py-4 px-3 text-center border shadow-sm transition-colors",
            netProfitMonthly > 0
              ? "bg-primary/10 border-primary/30 text-primary"
              : "bg-destructive/10 border-destructive/30 text-destructive"
          )}
        >
          <div
            className={cn(
              isMobile ? "text-[10px]" : "text-[11px] sm:text-xs",
              "text-foreground/80 mb-1 uppercase tracking-wide"
            )}
          >
            Laba Bersih / Bulan
          </div>

          <div
            className="font-extrabold tracking-tight tabular-nums break-words w-full mx-auto transition-[font-size] duration-300 leading-tight"
            style={{
              fontSize: isMobile
                ? "clamp(1.25rem, 5vw, 1.75rem)" // 20px - 28px di mobile
                : "clamp(1.75rem, 2.5vw, 2.5rem)", // 28px - 40px di desktop
              wordBreak: "break-word",
              overflowWrap: "break-word",
            }}
          >
            {formatRupiah(netProfitMonthly)}
          </div>
        </div>

        {/* 📊 Statistik utama */}
        <div
          className={cn(
            "grid w-full",
            isMobile ? "grid-cols-1 gap-3" : "grid-cols-2 gap-4"
          )}
        >
          <KPIItem label="Omzet" value={formatRupiah(revenueMonthly)} />
          <KPIItem label="HPP / Bulan" value={formatRupiah(cogsMonthly)} />
          <KPIItem label="Opex / Bulan" value={formatRupiah(opexMonthly)} />
          <KPIItem label="Target Penjualan" value={safeBreakeven} />
        </div>

        {/* ⏱️ Estimasi waktu balik modal */}
        <div className="mt-2 w-full">
          <KPIItem label="Waktu Balik Modal" value={safePayback} highlight />
        </div>

        {/* 📈 Kesimpulan */}
        <div
          className={cn(
            "mt-4 rounded-lg bg-muted/30 p-3 border shadow-sm leading-relaxed text-muted-foreground",
            isMobile ? "text-xs" : "text-sm sm:text-base"
          )}
        >
          {conclusion}
        </div>
      </CardContent>

      {/* 📘 Footer edukatif */}
      <CardFooter
        className={cn(
          "border-t bg-muted/20 flex flex-col gap-1 leading-relaxed rounded-b-lg text-muted-foreground",
          isMobile
            ? "px-2 py-3 text-[10px]"
            : "px-4 py-3 text-[11px] sm:text-xs"
        )}
      >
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
