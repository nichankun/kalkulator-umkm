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

/* ── Helpers ───────────────────────────────────────────────────────────── */

const toNumber = (val: unknown): number | undefined => {
  if (val === null || val === undefined) return undefined;
  if (typeof val === "number") return Number.isFinite(val) ? val : undefined;
  if (typeof val === "string") {
    const cleaned = val.replace(/[^\d.-]/g, "");
    if (!cleaned || cleaned === "-" || cleaned === "." || cleaned === "-.")
      return undefined;
    const n = Number(cleaned);
    return Number.isFinite(n) ? n : undefined;
  }
  return undefined;
};

const safe = (n: number): number => (Number.isFinite(n) ? n : 0);
const sum = (arr: readonly number[]) => arr.reduce((a, b) => a + b, 0);

/* ── Core Calculation ──────────────────────────────────────────────────── */

export function hitungUsaha(nilai: NilaiFormulir): HasilPerhitunganData {
  // Modal & OPEX bisa dihitung kapan saja
  const totalModal = safe(
    sum((nilai.capitalItems ?? []).map((i) => safe(toNumber(i.price) ?? 0)))
  );
  const biayaOpexBulanan = safe(
    sum((nilai.opexItems ?? []).map((i) => safe(toNumber(i.price) ?? 0)))
  );

  // HPP per batch & per unit
  const totalHppPerBatch = safe(
    sum((nilai.hppItems ?? []).map((i) => safe(toNumber(i.cost) ?? 0)))
  );
  const outputPerBatch = safe(toNumber(nilai.outputPerBatch) ?? 0);
  const hppPerUnit =
    outputPerBatch > 0 ? safe(totalHppPerBatch / outputPerBatch) : 0;

  const price = toNumber(nilai.price);
  const targetPerDay = toNumber(nilai.targetPerDay);
  const daysPerMonth = toNumber(nilai.daysPerMonth);

  // Kalau input utama belum lengkap → tampilkan “—” di UI via formatter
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
      omzetBulanan: Number.NaN,
      biayaOpexBulanan,
      biayaProduksiBulanan: Number.NaN,
      labaBersihBulanan: Number.NaN,
      titikBalik: Number.POSITIVE_INFINITY,
      balikModalBulan: Number.POSITIVE_INFINITY,
      monthlyUnits: Number.NaN,
    };
  }

  // Units & omzet
  const monthlyUnits = safe(targetPerDay * daysPerMonth);
  const omzetBulanan = safe(monthlyUnits * price);

  // Biaya produksi & laba
  const biayaProduksiBulanan = safe(hppPerUnit * monthlyUnits);
  const labaBersihBulanan = safe(
    omzetBulanan - biayaProduksiBulanan - biayaOpexBulanan
  );

  // Titik impas (unit)
  const opexPerUnit = monthlyUnits > 0 ? biayaOpexBulanan / monthlyUnits : 0;
  const labaBersihPerUnit = price - hppPerUnit - opexPerUnit;
  const titikBalik =
    labaBersihPerUnit > 0
      ? Math.ceil(totalModal / labaBersihPerUnit)
      : Number.POSITIVE_INFINITY;

  // Bulan balik modal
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
