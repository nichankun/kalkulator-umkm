// src/lib/hitungusaha.ts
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

const toNumber = (val: unknown): number | undefined => {
  if (val == null) return undefined;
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

export function hitungUsaha(nilai: NilaiFormulir): HasilPerhitunganData {
  const totalModal = safe(
    sum((nilai.capitalItems ?? []).map((i) => safe(toNumber(i.price) ?? 0)))
  );
  const biayaOpexBulanan = safe(
    sum((nilai.opexItems ?? []).map((i) => safe(toNumber(i.price) ?? 0)))
  );

  let totalHppPerBatch = 0;
  if (nilai.hppLengkap?.length) {
    totalHppPerBatch = safe(
      sum(
        nilai.hppLengkap.map((i) => {
          const price = safe(toNumber(i.price) ?? 0);
          const qty = safe(toNumber(i.quantity) ?? 0);
          const lossPct = safe(toNumber(i.loss) ?? 0);
          const lossFactor = 1 - lossPct / 100;
          return lossFactor > 0 ? (price * qty) / lossFactor : price * qty;
        })
      )
    );
  } else {
    totalHppPerBatch = safe(
      sum((nilai.hppItems ?? []).map((i) => safe(toNumber(i.cost) ?? 0)))
    );
  }

  const outputPerBatch = safe(toNumber(nilai.outputPerBatch) ?? 0);
  const hppPerUnit =
    outputPerBatch > 0 ? safe(totalHppPerBatch / outputPerBatch) : 0;

  const price = toNumber(nilai.price);
  const targetPerDay = toNumber(nilai.targetPerDay);
  const daysPerMonth = toNumber(nilai.daysPerMonth);

  if (
    price == null ||
    targetPerDay == null ||
    daysPerMonth == null ||
    outputPerBatch <= 0
  ) {
    return {
      totalModal,
      totalHppPerBatch,
      hppPerUnit,
      omzetBulanan: NaN,
      biayaOpexBulanan,
      biayaProduksiBulanan: NaN,
      labaBersihBulanan: NaN,
      titikBalik: Infinity,
      balikModalBulan: Infinity,
      monthlyUnits: NaN,
    };
  }

  const monthlyUnits = safe(targetPerDay * daysPerMonth);
  const omzetBulanan = safe(monthlyUnits * price);
  const biayaProduksiBulanan = safe(hppPerUnit * monthlyUnits);
  const labaBersihBulanan = safe(
    omzetBulanan - biayaProduksiBulanan - biayaOpexBulanan
  );

  const opexPerUnit = monthlyUnits > 0 ? biayaOpexBulanan / monthlyUnits : 0;
  const labaBersihPerUnit = price - hppPerUnit - opexPerUnit;
  const titikBalik =
    labaBersihPerUnit > 0
      ? Math.ceil(totalModal / labaBersihPerUnit)
      : Infinity;
  const balikModalBulan =
    labaBersihBulanan > 0
      ? Number((totalModal / labaBersihBulanan).toFixed(1))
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
