"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import jsPDF from "jspdf";
import { hitungUsaha } from "@/lib/hitungusaha";
import type { NilaiFormulir } from "@/lib/formschema";

interface PDFRingkasanProps {
  nilai: NilaiFormulir;
}

export function PDFRingkasan({ nilai }: PDFRingkasanProps) {
  const hasil = React.useMemo(() => hitungUsaha(nilai), [nilai]);

  const handleDownload = () => {
    const doc = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    // 🎨 Palet warna elegan
    const text = "#222";
    const muted = "#555";
    const highlight = "#0057ff";
    const divider = "#cccccc";
    const sectionBg = "#f8f8f8";
    const highlightBg = "#eef5ff";

    const startX = 20;
    const endX = 190;
    const bottomLimit = 270; // batas bawah halaman
    let y = 25;

    const now = new Date();
    const formattedDate = now.toLocaleString("id-ID", {
      dateStyle: "long",
      timeStyle: "short",
    });

    // 🧩 Fungsi bantu buat page break otomatis
    const checkPage = (extraSpace = 12) => {
      if (y + extraSpace > bottomLimit) {
        doc.addPage();
        y = 25;
      }
    };

    // 🧾 Header
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.setTextColor(text);
    doc.text("Ringkasan Usaha", startX, y);
    y += 6;
    doc.setDrawColor(divider);
    doc.line(startX, y, endX, y);
    y += 10;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(muted);
    doc.text("Laporan otomatis berdasarkan data simulasi terakhir.", startX, y);
    y += 12;

    // 🔖 Fungsi bantu
    const sectionTitle = (title: string) => {
      checkPage(20);
      doc.setFillColor(sectionBg);
      doc.rect(startX - 2, y - 4, 172, 9, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.setTextColor(text);
      doc.text(title.toUpperCase(), startX, y + 2);
      y += 12;
    };

    const fieldLine = (
      label: string,
      value: string | number,
      isHighlight = false
    ) => {
      checkPage(10);
      if (isHighlight) {
        doc.setFillColor(highlightBg);
        doc.rect(startX - 2, y - 4, 172, 8, "F");
      }

      doc.setFontSize(10);
      doc.setTextColor(muted);
      doc.text(label, startX, y);

      doc.setDrawColor("#e0e0e0");
      doc.line(startX, y + 1.5, endX - 15, y + 1.5);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(isHighlight ? "#0040cc" : highlight);
      doc.text(String(value || "—"), endX - 10, y, { align: "right" });

      doc.setFont("helvetica", "normal");
      y += 8;
    };

    // 📍 Bagian 1 - Identitas
    sectionTitle("1. Identitas");
    fieldLine("Nama Usaha", nilai.bizName || "—");
    y += 4;

    // 📍 Bagian 2 - Modal Awal
    sectionTitle("2. Modal Awal");
    if (nilai.capitalItems?.length) {
      nilai.capitalItems.forEach((m) => {
        fieldLine(m.name || "-", formatRupiah(m.price || 0));
      });
    } else {
      fieldLine("—", "Tidak ada data");
    }
    y += 4;

    // 📍 Bagian 3 - Biaya Bulanan
    sectionTitle("3. Biaya Bulanan");
    if (nilai.opexItems?.length) {
      nilai.opexItems.forEach((b) => {
        fieldLine(b.name || "-", formatRupiah(b.price || 0));
      });
    } else {
      fieldLine("—", "Tidak ada data");
    }
    y += 4;

    // 📍 Bagian 4 - HPP
    sectionTitle("4. HPP");
    const hppItems =
      nilai.hppLengkap && nilai.hppLengkap.length > 0
        ? nilai.hppLengkap.map((i) => ({
            komponen: i.name,
            biaya: (i.price ?? 0) * Number(i.quantity || 0),
          }))
        : (nilai.hppItems ?? []).map((i) => ({
            komponen: i.name,
            biaya: i.cost,
          }));

    if (hppItems.length) {
      hppItems.forEach((h) => {
        fieldLine(h.komponen || "-", formatRupiah(h.biaya));
      });
    } else {
      fieldLine("—", "Tidak ada data");
    }
    y += 4;

    // 📍 Bagian 5 - Harga & Target
    sectionTitle("5. Harga & Target");
    fieldLine("Harga jual", formatRupiah(nilai.price || 0));
    fieldLine("Target per hari", `${nilai.targetPerDay || 0} unit`);
    fieldLine("Hari jual per bulan", `${nilai.daysPerMonth || 0} hari`);
    y += 4;

    // 📍 Bagian 6 - Ringkasan Usaha
    sectionTitle("6. Ringkasan Usaha");
    fieldLine("Omzet / bulan", formatRupiah(hasil.omzetBulanan));
    fieldLine("Produksi / bulan", formatRupiah(hasil.biayaProduksiBulanan));
    fieldLine("Biaya / bulan", formatRupiah(hasil.biayaOpexBulanan));
    fieldLine(
      "Penjualan / bulan",
      hasil.monthlyUnits ? `${hasil.monthlyUnits} unit` : "—"
    );
    fieldLine(
      "Titik balik (break even)",
      hasil.titikBalik ? `${hasil.titikBalik} unit` : "—"
    );
    fieldLine(
      "Waktu balik modal",
      hasil.balikModalBulan ? `${hasil.balikModalBulan} bulan` : "—"
    );
    fieldLine(
      "Laba Bersih / Bulan",
      formatRupiah(hasil.labaBersihBulanan),
      true
    );

    // 📍 Footer
    checkPage(20);
    y += 10;
    doc.setDrawColor(divider);
    doc.line(startX, y, endX, y);
    y += 6;
    doc.setFontSize(9);
    doc.setTextColor(muted);
    doc.text(`Dibuat: ${formattedDate}`, startX, y);
    doc.text("© 2025 UMKM Tools", endX, y, { align: "right" });

    doc.save(`${nilai.bizName || "ringkasan-usaha"}.pdf`);
  };

  return (
    <div className="w-full flex justify-center mt-6">
      <Button onClick={handleDownload} className="rounded-lg px-4 font-medium">
        <Download className="h-4 w-4" /> Download PDF
      </Button>
    </div>
  );
}

function formatRupiah(n?: number) {
  if (n == null || isNaN(n)) return "—";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
}
