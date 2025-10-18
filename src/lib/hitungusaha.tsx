import type { NilaiFormulir } from "./formschema";

export interface HasilPerhitunganData {
  totalModal: number;
  totalHppPerBatch: number;
  hppPerUnit: number;
  omzetBulanan: number;
  biayaOpexBulanan: number;
  biayaProduksiBulanan: number;
  labaBersihBulanan: number;
  titikBalik: number;
  balikModalBulan: number;
}

/**
 * 🧠 Fungsi utama untuk menghitung kelayakan usaha berdasarkan input user.
 * Semua hasil dikembalikan dalam bentuk angka bersih dan aman digunakan di UI.
 */
export function hitungUsaha(nilai: NilaiFormulir): HasilPerhitunganData {
  const safeNumber = (v: number): number => (Number.isFinite(v) ? v : 0);

  /* 💼 Total Modal Awal */
  const totalModal = (nilai.capitalItems ?? []).reduce(
    (acc, item) => acc + (Number(item.price) || 0),
    0
  );

  /* 🧪 Total Biaya Produksi per Batch (HPP) */
  const totalHppPerBatch = (nilai.hppItems ?? []).reduce(
    (acc, item) => acc + (Number(item.cost) || 0),
    0
  );

  const outputPerBatch = Number(nilai.outputPerBatch) || 0;

  // 🛑 Jika output per batch tidak valid → hentikan perhitungan
  if (outputPerBatch <= 0) {
    return {
      totalModal: safeNumber(totalModal),
      totalHppPerBatch: safeNumber(totalHppPerBatch),
      hppPerUnit: 0,
      omzetBulanan: 0,
      biayaOpexBulanan: 0,
      biayaProduksiBulanan: 0,
      labaBersihBulanan: 0,
      titikBalik: Number.POSITIVE_INFINITY,
      balikModalBulan: Number.POSITIVE_INFINITY,
    };
  }

  /* 🧮 Hitung biaya produksi per unit */
  const hppPerUnit = totalHppPerBatch / outputPerBatch;

  /* 📈 Variabel utama dari form */
  const price = Number(nilai.price) || 0;
  const targetPerDay = Number(nilai.targetPerDay) || 0;
  const daysPerMonth = Number(nilai.daysPerMonth) || 0;

  /* 📊 Produksi dan pendapatan bulanan */
  const unitPerBulan = targetPerDay * daysPerMonth;
  const omzetBulanan = unitPerBulan * price;

  /* ⚙️ Biaya operasional per bulan */
  const biayaOpexBulanan = (nilai.opexItems ?? []).reduce(
    (acc, item) => acc + (Number(item.price) || 0),
    0
  );

  /* 🏭 Total biaya produksi bulanan */
  const biayaProduksiBulanan = hppPerUnit * unitPerBulan;

  /* 📊 Laba bersih per bulan */
  const labaBersihBulanan = Math.max(
    0,
    omzetBulanan - biayaProduksiBulanan - biayaOpexBulanan
  );

  /* 🎯 Perhitungan titik balik (break-even point) */
  const opexPerUnit = unitPerBulan > 0 ? biayaOpexBulanan / unitPerBulan : 0;
  const labaBersihPerUnit = price - hppPerUnit - opexPerUnit;

  const titikBalik =
    labaBersihPerUnit <= 0
      ? Number.POSITIVE_INFINITY
      : Math.ceil(totalModal / labaBersihPerUnit);

  /* ⏳ Estimasi waktu balik modal (bulan) */
  const balikModalBulan =
    labaBersihBulanan <= 0
      ? Number.POSITIVE_INFINITY
      : Number((totalModal / labaBersihBulanan).toFixed(1));

  return {
    totalModal: safeNumber(totalModal),
    totalHppPerBatch: safeNumber(totalHppPerBatch),
    hppPerUnit: safeNumber(hppPerUnit),
    omzetBulanan: safeNumber(omzetBulanan),
    biayaOpexBulanan: safeNumber(biayaOpexBulanan),
    biayaProduksiBulanan: safeNumber(biayaProduksiBulanan),
    labaBersihBulanan: safeNumber(labaBersihBulanan),
    titikBalik: safeNumber(titikBalik),
    balikModalBulan: safeNumber(balikModalBulan),
  };
}
