import type { NilaiFormulir } from "./formschema";

export interface HasilPerhitunganData {
  /** Total modal awal (Rp) */
  totalModal: number;
  /** Total HPP per batch (Rp) */
  totalHppPerBatch: number;
  /** HPP per unit (Rp) */
  hppPerUnit: number;
  /** Omzet bulanan (Rp) */
  omzetBulanan: number;
  /** Total OPEX bulanan (Rp) */
  biayaOpexBulanan: number;
  /** Total biaya produksi bulanan (Rp) */
  biayaProduksiBulanan: number;
  /** Laba bersih bulanan (Rp) */
  labaBersihBulanan: number;
  /** Break-even dalam UNIT terjual (bukan bulan) */
  titikBalik: number;
  /** Estimasi bulan untuk balik modal (Infinity jika tidak mungkin) */
  balikModalBulan: number;
  /** Produksi/Penjualan unit per bulan (target) */
  monthlyUnits: number;
}

/* ── Helpers pure & safe ──────────────────────────────────────────────────── */

/** Parse angka dari unknown/string "jujur" (hapus simbol, spasi, dsb). */
const toNumber = (val: unknown): number | undefined => {
  if (val === null || val === undefined) return undefined;
  if (typeof val === "number") return Number.isFinite(val) ? val : undefined;
  if (typeof val === "string") {
    const cleaned = val.replace(/[^\d.-]/g, "");
    if (
      cleaned === "" ||
      cleaned === "-" ||
      cleaned === "." ||
      cleaned === "-."
    )
      return undefined;
    const n = Number(cleaned);
    return Number.isFinite(n) ? n : undefined;
  }
  return undefined;
};

/** Pastikan finite; kalau tidak, kembalikan 0. */
const safe = (n: number): number => (Number.isFinite(n) ? n : 0);

/** Penjumlahan aman untuk array angka. */
const sum = (arr: readonly number[]) => arr.reduce((a, b) => a + b, 0);

/* ── Core Calculation (pure, deterministic) ───────────────────────────────── */

export function hitungUsaha(nilai: NilaiFormulir): HasilPerhitunganData {
  // 💼 Total modal awal
  const totalModal = safe(
    sum((nilai.capitalItems ?? []).map((i) => safe(toNumber(i.price) ?? 0)))
  );

  // ⚙️ OPEX bulanan
  const biayaOpexBulanan = safe(
    sum((nilai.opexItems ?? []).map((i) => safe(toNumber(i.price) ?? 0)))
  );

  // 🏭 Total HPP per batch
  const totalHppPerBatch = safe(
    sum((nilai.hppItems ?? []).map((i) => safe(toNumber(i.cost) ?? 0)))
  );

  const outputPerBatch = safe(toNumber(nilai.outputPerBatch) ?? 0);
  const hppPerUnit =
    outputPerBatch > 0 ? safe(totalHppPerBatch / outputPerBatch) : 0;

  // Variabel utama
  const price = toNumber(nilai.price);
  const targetPerDay = toNumber(nilai.targetPerDay);
  const daysPerMonth = toNumber(nilai.daysPerMonth);

  // Jika belum lengkap → tetap kembalikan metrik yang bisa dihitung real-time
  if (
    price === undefined ||
    targetPerDay === undefined ||
    daysPerMonth === undefined ||
    outputPerBatch <= 0
  ) {
    return {
      totalModal,
      totalHppPerBatch,
      hppPerUnit,
      omzetBulanan: 0,
      biayaOpexBulanan,
      biayaProduksiBulanan: 0,
      labaBersihBulanan: 0,
      titikBalik: Number.POSITIVE_INFINITY,
      balikModalBulan: Number.POSITIVE_INFINITY,
      monthlyUnits: 0,
    };
  }

  // 📦 Produksi/penjualan bulanan (target) & omzet
  const monthlyUnits = safe(targetPerDay * daysPerMonth);
  const omzetBulanan = safe(monthlyUnits * price);

  // 🏭 Biaya produksi bulanan
  const biayaProduksiBulanan = safe(hppPerUnit * monthlyUnits);

  // 💰 Laba bersih bulanan
  const labaBersihBulanan = safe(
    omzetBulanan - biayaProduksiBulanan - biayaOpexBulanan
  );

  // 🎯 Titik impas (UNIT, bukan bulan)
  const opexPerUnit = monthlyUnits > 0 ? biayaOpexBulanan / monthlyUnits : 0;
  const labaBersihPerUnit = price - hppPerUnit - opexPerUnit;

  const titikBalik =
    labaBersihPerUnit > 0
      ? Math.ceil(totalModal / labaBersihPerUnit)
      : Number.POSITIVE_INFINITY;

  // ⏳ Estimasi bulan balik modal
  const balikModalBulan =
    labaBersihBulanan > 0
      ? Number((totalModal / labaBersihBulanan).toFixed(1))
      : Number.POSITIVE_INFINITY;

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
