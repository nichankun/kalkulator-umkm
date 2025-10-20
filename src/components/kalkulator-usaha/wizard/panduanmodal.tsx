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
      {/* 📘 Tombol Panduan */}
      <Button
        type="button"
        variant="destructive"
        size="sm"
        onClick={() => setOpen(true)}
        aria-label="Buka panduan penggunaan kalkulator usaha"
        className="px-2 py-1 text-xs md:px-4 md:py-2 md:text-sm font-medium"
      >
        Panduan Penggunaan
      </Button>

      {/* 📚 Modal Panduan */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="max-w-2xl max-h-[90vh] overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">
              Panduan Penggunaan Kalkulator Usaha
            </DialogTitle>
            <DialogDescription className="text-muted-foreground text-balance">
              Panduan ini akan membantu kamu mengisi simulasi usaha langkah demi
              langkah supaya hasil perhitungan akurat, mudah dimengerti, dan
              sesuai kondisi nyata.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 text-sm leading-relaxed text-foreground/90">
            <section>
              <h3 className="font-semibold text-base mb-2">
                Tujuan Simulasi Ini
              </h3>
              <p>
                Kalkulator ini dibuat untuk membantumu memahami gambaran
                finansial usaha secara sederhana. Kamu bisa menghitung total
                modal yang dibutuhkan, biaya bulanan, biaya produksi, serta
                mengetahui berapa harga jual yang tepat dan kapan modal bisa
                kembali.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-base mb-2">Cara Menggunakan</h3>
              <ol className="list-decimal list-inside space-y-2">
                <li>
                  <strong>Identitas Usaha:</strong> Isi nama dan deskripsi
                  usaha. Contohnya: “Bakso Pak Didi” atau “Laundry Express”. Ini
                  penting agar hasil simulasi lebih terarah ke bisnis yang kamu
                  jalankan.
                </li>
                <li>
                  <strong>Modal Awal:</strong> Masukkan semua pengeluaran awal
                  seperti pembelian alat, renovasi tempat, biaya izin, dan
                  perlengkapan. Langkah ini membantu kamu tahu berapa total uang
                  yang harus disiapkan sebelum mulai usaha.
                </li>
                <li>
                  <strong>Biaya Bulanan:</strong> Isi semua biaya rutin yang
                  dikeluarkan tiap bulan seperti sewa tempat, listrik, air,
                  gaji, internet, dan biaya operasional lainnya. Ini penting
                  supaya kamu tahu beban biaya tetap usaha.
                </li>
                <li>
                  <strong>Biaya Produksi (HPP):</strong> Masukkan biaya bahan
                  baku dan biaya proses produksi per satu kali produksi
                  (*batch*). Misalnya bahan kopi, gula, gas, atau kemasan. Satu
                  batch artinya satu kali produksi penuh, contohnya 50 cup kopi
                  atau 100 porsi bakso.
                </li>
                <li>
                  <strong>Harga & Target Penjualan:</strong> Tentukan harga jual
                  per unit dan perkiraan jumlah produk yang bisa dijual per
                  bulan. Dari sini kamu bisa melihat estimasi omzet, laba
                  bersih, titik impas, dan waktu balik modal.
                </li>
              </ol>
            </section>

            <section>
              <h3 className="font-semibold text-base mb-2">
                Kesalahan Umum yang Harus Dihindari
              </h3>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li>
                  Melewatkan biaya kecil seperti kemasan, plastik, atau ongkir –
                  padahal ini memengaruhi hasil akhir.
                </li>
                <li>
                  Mengisi jumlah produksi per batch dengan angka asal –
                  seharusnya sesuai dengan jumlah nyata yang bisa dihasilkan.
                </li>
                <li>
                  Lupa memasukkan penyusutan alat pada perhitungan modal awal.
                </li>
              </ul>
            </section>

            <section>
              <h3 className="font-semibold text-base mb-2">
                Tips Supaya Hasil Lebih Realistis
              </h3>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  Gunakan rata-rata penjualan 2–3 bulan terakhir untuk mengisi
                  target penjualan agar hasilnya lebih akurat.
                </li>
                <li>
                  Selalu perbarui harga bahan baku dengan harga terbaru supaya
                  perhitungan tetap relevan.
                </li>
                <li>
                  Coba isi beberapa skenario harga jual untuk membandingkan
                  margin keuntungan dan waktu balik modal.
                </li>
              </ul>
            </section>

            <section>
              <h3 className="font-semibold text-base mb-2">
                Cara Membaca Hasil Perhitungan
              </h3>
              <p>
                Setelah semua langkah terisi, kamu akan melihat hasil simulasi
                di sisi kanan, antara lain:
              </p>
              <ul className="list-disc list-inside space-y-1 mt-1">
                <li>
                  <strong>Omzet Bulanan:</strong> total pendapatan dari
                  penjualan produk.
                </li>
                <li>
                  <strong>Biaya Produksi:</strong> total biaya bahan baku dan
                  proses produksi per bulan.
                </li>
                <li>
                  <strong>Biaya Operasional:</strong> total pengeluaran rutin
                  bulanan.
                </li>
                <li>
                  <strong>Laba Bersih:</strong> pendapatan bersih setelah semua
                  biaya dikurangi.
                </li>
                <li>
                  <strong>Titik Impas:</strong> jumlah unit produk yang harus
                  dijual agar usaha tidak rugi.
                </li>
                <li>
                  <strong>Waktu Balik Modal:</strong> estimasi berapa bulan yang
                  dibutuhkan untuk menutup seluruh modal awal.
                </li>
              </ul>
              <p className="mt-2 text-muted-foreground">
                Semua hasil ini bersifat simulasi dan bertujuan membantu kamu
                membuat keputusan usaha. Angkanya bisa berubah sesuai kondisi
                nyata di lapangan.
              </p>
            </section>

            <p className="pt-2 text-muted-foreground">
              Semua hasil perhitungan akan muncul otomatis saat kamu mengisi
              data. Kamu bisa mengubah data kapan pun, dan hasil simulasi akan
              langsung diperbarui.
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
