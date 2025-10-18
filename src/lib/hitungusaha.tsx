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

export function hitungUsaha(nilai: NilaiFormulir): HasilPerhitunganData {
  const safeNumber = (v: number) => (Number.isFinite(v) ? v : 0);

  const totalModal = (nilai.capitalItems ?? []).reduce(
    (a, b) => a + (Number(b.price) || 0),
    0
  );

  const totalHppPerBatch = (nilai.hppItems ?? []).reduce(
    (a, b) => a + (Number(b.cost) || 0),
    0
  );

  const outputPerBatch = Number(nilai.outputPerBatch) || 0;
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

  const hppPerUnit = totalHppPerBatch / outputPerBatch;
  const price = Number(nilai.price) || 0;
  const targetPerDay = Number(nilai.targetPerDay) || 0;
  const daysPerMonth = Number(nilai.daysPerMonth) || 0;

  const unitPerBulan = targetPerDay * daysPerMonth;
  const omzetBulanan = unitPerBulan * price;

  const biayaOpexBulanan = (nilai.opexItems ?? []).reduce(
    (a, b) => a + (Number(b.price) || 0),
    0
  );

  const biayaProduksiBulanan = hppPerUnit * unitPerBulan;
  const labaBersihBulanan = Math.max(
    0,
    omzetBulanan - biayaProduksiBulanan - biayaOpexBulanan
  );

  const opexPerUnit = unitPerBulan > 0 ? biayaOpexBulanan / unitPerBulan : 0;
  const labaBersihPerUnit = price - hppPerUnit - opexPerUnit;

  const titikBalik =
    labaBersihPerUnit <= 0
      ? Number.POSITIVE_INFINITY
      : Math.ceil(totalModal / labaBersihPerUnit);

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
