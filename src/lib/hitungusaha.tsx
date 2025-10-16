// 📁 lib/hitungUsaha.ts
export interface NilaiFormulir {
  bizName: string;
  capitalItems: { name: string; price: number }[];
  hppItems: { name: string; cost: number }[];
  outputPerBatch: number;
  price: number;
  targetPerDay: number;
  daysPerMonth: number;
  opexItems: { name: string; price: number }[];
}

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
  const totalModal = (nilai.capitalItems ?? []).reduce(
    (a, b) => a + Number(b.price || 0),
    0
  );

  const totalHppPerBatch = (nilai.hppItems ?? []).reduce(
    (a, b) => a + Number(b.cost || 0),
    0
  );

  const outputPerBatch = Math.max(1, Number(nilai.outputPerBatch) || 1);
  const hppPerUnit = totalHppPerBatch / outputPerBatch;
  const price = Number(nilai.price) || 0;
  const targetPerDay = Number(nilai.targetPerDay) || 0;
  const daysPerMonth = Number(nilai.daysPerMonth) || 0;

  const labaKotorPerUnit = Math.max(0, price - hppPerUnit);
  const unitPerBulan = targetPerDay * daysPerMonth;
  const omzetBulanan = unitPerBulan * price;

  const biayaOpexBulanan = (nilai.opexItems ?? []).reduce(
    (a, b) => a + Number(b.price || 0),
    0
  );

  const biayaProduksiBulanan = hppPerUnit * unitPerBulan;
  const labaBersihBulanan = Math.max(
    0,
    omzetBulanan - biayaProduksiBulanan - biayaOpexBulanan
  );

  const titikBalik =
    labaKotorPerUnit <= 0
      ? Number.POSITIVE_INFINITY
      : Math.ceil((totalModal + biayaOpexBulanan) / labaKotorPerUnit);

  const balikModalBulan =
    labaBersihBulanan <= 0
      ? Number.POSITIVE_INFINITY
      : Number((totalModal / labaBersihBulanan).toFixed(1));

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
  };
}
