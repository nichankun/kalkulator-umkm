// src/lib/formschema.ts
import { z } from "zod";

const NonEmptyString = z.string().trim().min(1, "Wajib diisi.");

const Rupiah = z.coerce
  .number()
  .refine(Number.isFinite, "Angka tidak valid.")
  .min(0, "Tidak boleh negatif.")
  .max(1_000_000_000_000, "Nilai terlalu besar.");

const Unit = z.coerce
  .number()
  .refine(Number.isFinite, "Angka tidak valid.")
  .min(0, "Tidak boleh negatif.")
  .max(10_000_000, "Jumlah terlalu besar.");

const CapitalItem = z
  .object({
    name: NonEmptyString,
    price: Rupiah,
  })
  .strict();

const HppItem = z
  .object({
    name: NonEmptyString,
    cost: Rupiah,
  })
  .strict();

const HppLengkapItem = z
  .object({
    name: NonEmptyString,
    category: z.string().trim().default(""),
    unit: z.string().trim().default(""),
    price: Rupiah,
    quantity: z.coerce
      .number()
      .refine(Number.isFinite, "Jumlah tidak valid.")
      .min(0, "Jumlah tidak boleh negatif.")
      .max(10_000_000, "Jumlah terlalu besar.")
      .default(0),
    loss: z.coerce.number().min(0).max(100).default(0),
  })
  .strict();

const OpexItem = z
  .object({
    name: NonEmptyString,
    price: Rupiah,
  })
  .strict();

export const skemaFormulir = z
  .object({
    bizName: NonEmptyString,
    capitalItems: z.array(CapitalItem).default([]),
    hppItems: z.array(HppItem).default([]),
    hppLengkap: z.array(HppLengkapItem).default([]),
    outputPerBatch: z.coerce
      .number()
      .refine(Number.isFinite, "Angka tidak valid.")
      .min(1, "Minimal 1 unit per batch.")
      .max(10_000_000, "Nilainya terlalu besar.")
      .default(1),
    price: Rupiah.default(0),
    targetPerDay: Unit.default(0),
    daysPerMonth: z.coerce
      .number()
      .refine(Number.isFinite, "Angka tidak valid.")
      .min(1, "Minimal 1 hari jual.")
      .max(31, "Maksimal 31.")
      .default(30),
    opexItems: z.array(OpexItem).default([]),
  })
  .strict();

export type NilaiFormulir = z.infer<typeof skemaFormulir>;

export const nilaiAwal: NilaiFormulir = {
  bizName: "",
  capitalItems: [],
  hppItems: [],
  hppLengkap: [],
  outputPerBatch: 0,
  price: 0,
  targetPerDay: 0,
  daysPerMonth: 30,
  opexItems: [],
};
