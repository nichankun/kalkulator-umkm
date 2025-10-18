import { z } from "zod";

/* 🧠 Primitive helpers */
const NonEmptyString = z
  .string()
  .trim()
  .min(1, "Wajib diisi. Jangan dibiarkan kosong ya.");

const Rupiah = z.coerce
  .number()
  .refine(Number.isFinite, "Harus angka yang valid.")
  .min(0, "Tidak boleh negatif.")
  .max(500_000_000, "Terlalu besar, cek kembali nilainya.");

/* 🧱 Schema utama */
export const skemaFormulir = z
  .object({
    /* 📛 Identitas */
    bizName: NonEmptyString.describe("Nama usaha atau produk"),

    /* 💼 Modal awal */
    capitalItems: z
      .array(
        z
          .object({
            name: NonEmptyString.describe("Nama alat/peralatan"),
            price: Rupiah.describe("Harga per alat (Rp)"),
          })
          .strict()
      )
      .default([]),

    /* 🧪 Biaya produksi */
    hppItems: z
      .array(
        z
          .object({
            name: NonEmptyString.describe("Nama bahan atau komponen"),
            cost: Rupiah.describe("Biaya per komponen (Rp)"),
          })
          .strict()
      )
      .default([]),

    /* 📦 Output per batch */
    outputPerBatch: z.coerce
      .number()
      .refine(Number.isFinite, "Harus angka valid.")
      .min(1, "Minimal 1 unit per batch.")
      .max(1_000_000, "Nilainya terlalu besar. Coba cek kembali.")
      .default(100),

    /* 📈 Harga & Target */
    price: Rupiah.default(0).describe("Harga jual per unit (Rp)"),
    targetPerDay: Rupiah.default(0).describe("Target unit terjual per hari"),
    daysPerMonth: z.coerce
      .number()
      .refine(Number.isFinite, "Harus angka valid.")
      .min(1, "Minimal 1 hari jual.")
      .max(31, "Jumlah hari maksimal 31.")
      .default(30),

    /* ⚙️ Opex */
    opexItems: z
      .array(
        z
          .object({
            name: NonEmptyString.describe("Jenis biaya operasional"),
            price: Rupiah.describe("Biaya per bulan (Rp)"),
          })
          .strict()
      )
      .default([]),
  })
  .strict();

export type NilaiFormulir = z.infer<typeof skemaFormulir>;

/* 📊 Nilai awal */
export const nilaiAwal: NilaiFormulir = {
  bizName: "",
  capitalItems: [],
  hppItems: [],
  outputPerBatch: 0,
  price: 0,
  targetPerDay: 0,
  daysPerMonth: 30,
  opexItems: [],
};
