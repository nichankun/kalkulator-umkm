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
  monthlyUnits: number;
}

// 🧪 Helper: parse angka jujur
const toNumber = (val: unknown): number | undefined => {
  if (val === null || val === undefined) return undefined;
  if (typeof val === "string") {
    const cleaned = val.replace(/[^\d.-]/g, "");
    return cleaned === "" ? undefined : Number(cleaned);
  }
  return typeof val === "number" && Number.isFinite(val) ? val : undefined;
};

// 🛡️ Helper: jaga hasil tetap finite
const safe = (n: number): number =>
  Number.isFinite(n) && !Number.isNaN(n) ? n : 0;

export function hitungUsaha(nilai: NilaiFormulir): HasilPerhitunganData {
  // 💼 Total modal awal
  const totalModal = safe(
    (nilai.capitalItems ?? []).reduce(
      (acc, item) => acc + safe(toNumber(item.price) ?? 0),
      0
    )
  );

  // ⚙️ Biaya operasional bulanan → SELALU dihitung real-time
  const biayaOpexBulanan = safe(
    (nilai.opexItems ?? []).reduce(
      (acc, item) => acc + safe(toNumber(item.price) ?? 0),
      0
    )
  );

  // 🏭 Total biaya produksi per batch
  const totalHppPerBatch = safe(
    (nilai.hppItems ?? []).reduce(
      (acc, item) => acc + safe(toNumber(item.cost) ?? 0),
      0
    )
  );

  const outputPerBatch = safe(toNumber(nilai.outputPerBatch) ?? 0);
  const hppPerUnit =
    outputPerBatch > 0 ? safe(totalHppPerBatch / outputPerBatch) : 0;

  // ✅ Ambil semua variabel utama
  const price = toNumber(nilai.price);
  const targetPerDay = toNumber(nilai.targetPerDay);
  const daysPerMonth = toNumber(nilai.daysPerMonth);

  // 📊 Kalau harga atau target belum diisi → tetap tampilkan Opex
  if (
    price === undefined ||
    targetPerDay === undefined ||
    daysPerMonth === undefined
  ) {
    return {
      totalModal,
      totalHppPerBatch,
      hppPerUnit,
      omzetBulanan: 0,
      biayaOpexBulanan,
      biayaProduksiBulanan: 0,
      labaBersihBulanan: 0,
      titikBalik: Infinity,
      balikModalBulan: Infinity,
      monthlyUnits: 0,
    };
  }

  // 📊 Kalau output belum valid → tetap tampilkan Opex juga
  if (outputPerBatch <= 0) {
    return {
      totalModal,
      totalHppPerBatch,
      hppPerUnit: 0,
      omzetBulanan: 0,
      biayaOpexBulanan,
      biayaProduksiBulanan: 0,
      labaBersihBulanan: 0,
      titikBalik: Infinity,
      balikModalBulan: Infinity,
      monthlyUnits: 0,
    };
  }

  // 📦 Produksi bulanan & omzet
  const monthlyUnits = safe(targetPerDay * daysPerMonth);
  const omzetBulanan = safe(monthlyUnits * price);

  // 🏭 Biaya produksi bulanan
  const biayaProduksiBulanan = safe(hppPerUnit * monthlyUnits);

  // 💰 Laba bersih per bulan
  const labaBersihBulanan = safe(
    Math.max(0, omzetBulanan - biayaProduksiBulanan - biayaOpexBulanan)
  );

  // 🎯 Titik impas
  const opexPerUnit = monthlyUnits > 0 ? biayaOpexBulanan / monthlyUnits : 0;
  const labaBersihPerUnit = price - hppPerUnit - opexPerUnit;

  const titikBalik =
    labaBersihPerUnit > 0
      ? safe(Math.ceil(totalModal / labaBersihPerUnit))
      : Infinity;

  // ⏳ Estimasi waktu balik modal
  const balikModalBulan =
    labaBersihBulanan > 0
      ? safe(Number((totalModal / labaBersihBulanan).toFixed(1)))
      : Infinity;

  return {
    totalModal,
    totalHppPerBatch,
    hppPerUnit,
    omzetBulanan,
    biayaOpexBulanan,
    biayaProduksiBulanan,
    labaBersihBulanan,
    titikBalik,
    balikModalBulan,
    monthlyUnits,
  };
}
