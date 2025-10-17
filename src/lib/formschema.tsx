import { z } from "zod";

// 🔢 Primitif umum
const NonEmptyString = z.string().trim().min(1, "Wajib diisi");
const Rupiah = z.coerce
  .number()
  .refine(Number.isFinite, "Harus angka yang valid")
  .min(0, ">= 0")
  .max(1_000_000_000, "Terlalu besar, cek kembali nilainya");

// 🧱 Schema utama
export const skemaFormulir = z
  .object({
    bizName: z.string().trim().min(1, "Nama usaha wajib"),

    capitalItems: z
      .array(
        z
          .object({
            name: NonEmptyString,
            price: Rupiah,
          })
          .strict()
      )
      .default([]),

    hppItems: z
      .array(
        z
          .object({
            name: NonEmptyString,
            cost: Rupiah,
          })
          .strict()
      )
      .default([]),

    outputPerBatch: z.coerce
      .number()
      .refine(Number.isFinite, "Harus angka valid")
      .min(1, "Minimal 1")
      .max(1_000_000, "Terlalu besar")
      .default(100), // ✅ default masuk akal

    price: Rupiah.default(0),
    targetPerDay: Rupiah.default(0),
    daysPerMonth: Rupiah.default(30),

    opexItems: z
      .array(
        z
          .object({
            name: NonEmptyString,
            price: Rupiah,
          })
          .strict()
      )
      .default([]),
  })
  .strict();

export type NilaiFormulir = z.infer<typeof skemaFormulir>;

// 📊 Nilai awal bersih
export const nilaiAwal: NilaiFormulir = {
  bizName: "",
  capitalItems: [],
  hppItems: [],
  outputPerBatch: 100,
  price: 0,
  targetPerDay: 0,
  daysPerMonth: 30,
  opexItems: [],
};
