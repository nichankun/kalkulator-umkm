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
              Ikuti langkah berikut agar hasil perhitungan usaha sesuai dengan
              kondisi bisnismu.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 text-sm leading-relaxed text-foreground/90">
            <section>
              <h3 className="font-semibold mb-2">Tujuan</h3>
              <p>
                Kalkulator ini membantu kamu menghitung modal awal, biaya
                operasional, harga pokok produksi (HPP), harga jual, dan
                perkiraan laba bersih per bulan. Hasilnya dapat digunakan untuk
                mengetahui apakah usaha sudah menguntungkan dan berapa lama
                waktu yang dibutuhkan untuk balik modal.
              </p>
            </section>

            <section>
              <h3 className="font-semibold mb-2">Langkah-langkah Pengisian</h3>
              <ol className="list-decimal list-inside space-y-2">
                <li>
                  Isi <strong>nama usaha atau produk</strong> kamu. Contoh: Es
                  Kopi Awan, Bakso Mercon, Laundry Express.
                </li>
                <li>
                  Tambahkan <strong>modal awal</strong> seperti alat, mesin,
                  etalase, atau perlengkapan usaha lainnya.
                </li>
                <li>
                  Isi <strong>biaya operasional bulanan</strong> seperti sewa,
                  listrik, air, gaji, atau transportasi.
                </li>
                <li>
                  Pilih mode perhitungan HPP:
                  <ul className="list-disc list-inside ml-5 mt-1 space-y-1">
                    <li>
                      <strong>Sederhana</strong> – cukup isi total biaya bahan
                      per batch.
                    </li>
                    <li>
                      <strong>Lengkap (Profesional)</strong> – isi setiap bahan
                      dengan nama, satuan, harga, dan jumlahnya.
                    </li>
                  </ul>
                </li>
                <li>
                  Tentukan <strong>harga jual produk</strong> dan{" "}
                  <strong>target penjualan</strong> per hari dan jumlah hari
                  jual per bulan.
                </li>
              </ol>
            </section>

            <section>
              <h3 className="font-semibold mb-2">Tips Pengisian</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  Gunakan data nyata atau rata-rata penjualan beberapa bulan
                  terakhir.
                </li>
                <li>Perbarui harga bahan baku secara berkala.</li>
                <li>
                  Uji beberapa variasi harga jual untuk melihat margin dan waktu
                  balik modal terbaik.
                </li>
              </ul>
            </section>

            <section>
              <h3 className="font-semibold mb-2">Cara Membaca Hasil</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  <strong>Total Modal:</strong> seluruh biaya yang dikeluarkan
                  di awal usaha.
                </li>
                <li>
                  <strong>Total HPP per Batch:</strong> biaya bahan baku untuk
                  satu kali produksi.
                </li>
                <li>
                  <strong>HPP per Unit:</strong> biaya pokok untuk satu produk
                  jadi.
                </li>
                <li>
                  <strong>Omzet Bulanan:</strong> total pendapatan penjualan per
                  bulan.
                </li>
                <li>
                  <strong>Biaya Produksi Bulanan:</strong> total biaya bahan dan
                  produksi bulanan.
                </li>
                <li>
                  <strong>Biaya Operasional Bulanan:</strong> pengeluaran rutin
                  seperti sewa, listrik, atau gaji.
                </li>
                <li>
                  <strong>Laba Bersih Bulanan:</strong> keuntungan bersih
                  setelah dikurangi semua biaya.
                </li>
                <li>
                  <strong>Titik Balik:</strong> perkiraan jumlah unit atau waktu
                  hingga usaha mulai menghasilkan keuntungan.
                </li>
                <li>
                  <strong>Balik Modal:</strong> estimasi waktu untuk menutup
                  modal awal sepenuhnya.
                </li>
              </ul>

              <p className="mt-2 text-muted-foreground">
                Semua hasil dihitung otomatis sesuai data yang kamu isi. Gunakan
                hasil simulasi untuk memahami kondisi usaha dan menentukan
                strategi bisnis yang lebih tepat.
              </p>
            </section>

            <section>
              <h3 className="font-semibold mb-2">Penyimpanan Data</h3>
              <p className="text-muted-foreground">
                Semua data disimpan otomatis di perangkat kamu dan bisa diedit
                kapan saja tanpa koneksi internet. Tekan tombol
                &quot;Reset&quot; untuk menghapus semua data dan memulai ulang
                simulasi.
              </p>
            </section>
          </div>

          <DialogFooter>
            <Button onClick={() => setOpen(false)}>Mengerti</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
