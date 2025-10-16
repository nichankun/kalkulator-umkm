// src/lib/formschema.ts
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
      .default([])
      .transform((v) => v ?? []),

    hppItems: z
      .array(
        z
          .object({
            name: NonEmptyString,
            cost: Rupiah,
          })
          .strict()
      )
      .default([])
      .transform((v) => v ?? []),

    outputPerBatch: z.coerce
      .number()
      .refine(Number.isFinite, "Harus angka valid")
      .min(1, "Minimal 1")
      .max(1_000_000, "Terlalu besar")
      .default(1),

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
      .default([])
      .transform((v) => v ?? []),
  })
  .strict(); // 🚨 Tolak field tak dikenal

export type NilaiFormulir = z.infer<typeof skemaFormulir>;

// 📊 Nilai awal simulasi (dijaga ketat)
export const nilaiAwal = {
  bizName: "Bakso Awan Cerah",
  capitalItems: [
    { name: "Kompor gas", price: 600_000 },
    { name: "Panci besar", price: 250_000 },
  ],
  hppItems: [
    { name: "Daging sapi (per batch)", cost: 220_000 },
    { name: "Tepung & bumbu (per batch)", cost: 60_000 },
    { name: "Kemasan (cup/mangkuk) per batch", cost: 30_000 },
  ],
  outputPerBatch: 100,
  price: 12_000,
  targetPerDay: 60,
  daysPerMonth: 26,
  opexItems: [
    { name: "Gas & listrik", price: 250_000 },
    { name: "Transportasi", price: 200_000 },
    { name: "Sewa lapak", price: 500_000 },
  ],
} satisfies NilaiFormulir;
