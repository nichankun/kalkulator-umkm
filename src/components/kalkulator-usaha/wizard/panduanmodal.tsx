// src/components/panduanmodal.tsx
"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

export function PanduanModal() {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <Button
        type="button"
        size="sm"
        onClick={() => setOpen(true)}
        className="px-2 py-1 text-xs md:px-4 md:py-2 md:text-sm font-medium"
      >
        Panduan Penggunaan
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">
              Panduan Penggunaan Kalkulator Usaha
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Panduan ini membantu kamu mengisi simulasi usaha agar hasilnya
              akurat, mudah dipahami, dan realistis.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 text-sm leading-relaxed text-foreground/90">
            <section>
              <h3 className="font-semibold mb-2">Tujuan Simulasi</h3>
              <p>
                Kalkulator ini membantu memahami gambaran finansial usaha. Kamu
                bisa tahu modal, biaya bulanan, harga jual ideal, dan waktu
                balik modal.
              </p>
            </section>

            <section>
              <h3 className="font-semibold mb-2">Cara Menggunakan</h3>
              <ol className="list-decimal list-inside space-y-2">
                <li>Isi nama usaha, contoh: “Bakso Pak Didi”.</li>
                <li>
                  Masukkan semua modal awal seperti alat, izin, dan
                  perlengkapan.
                </li>
                <li>
                  Isi biaya rutin bulanan seperti sewa, listrik, dan gaji.
                </li>
                <li>
                  Masukkan biaya bahan baku & produksi per batch, misal 50 cup
                  kopi.
                </li>
                <li>Tentukan harga jual dan target penjualan per bulan.</li>
              </ol>
            </section>

            <section>
              <h3 className="font-semibold mb-2">Hindari Kesalahan Ini</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>Lupa biaya kecil seperti kemasan atau okie.</li>
                <li>Asal isi jumlah produksi per batch.</li>
                <li>Lupa perhitungkan penyusutan alat.</li>
              </ul>
            </section>

            <section>
              <h3 className="font-semibold mb-2">Tips Hasil Lebih Akurat</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>Pakai rata-rata penjualan 2–3 bulan terakhir.</li>
                <li>Update harga bahan baku secara berkala.</li>
                <li>
                  Coba beberapa harga jual untuk lihat margin & balik modal.
                </li>
              </ul>
            </section>

            <section>
              <h3 className="font-semibold mb-2">Cara Membaca Hasil</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>Omzet: total pendapatan penjualan.</li>
                <li>Biaya Produksi: total bahan baku per bulan.</li>
                <li>Biaya Operasional: pengeluaran rutin bulanan.</li>
                <li>Laba Bersih: hasil setelah dikurangi semua biaya.</li>
                <li>Titik Impas: unit minimum agar tidak rugi.</li>
                <li>Balik Modal: estimasi waktu menutup modal awal.</li>
              </ul>
              <p className="mt-2 text-muted-foreground">
                Semua hasil bersifat simulasi untuk membantu pengambilan
                keputusan usaha.
              </p>
            </section>

            <p className="pt-2 text-muted-foreground">
              Hasil diperbarui otomatis setiap kali kamu mengisi data.
            </p>
          </div>

          <DialogFooter>
            <Button onClick={() => setOpen(false)}>Saya Mengerti</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
