import { z } from "zod";

/* ── Primitives ─────────────────────────────────────────────────────────── */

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

/* ── Skema Utama ───────────────────────────────────────────────────────── */

const CapitalItem = z
  .object({
    name: NonEmptyString.describe("Nama alat atau perlengkapan"),
    price: Rupiah.describe("Harga per alat (Rp)"),
  })
  .strict();

const HppItem = z
  .object({
    name: NonEmptyString.describe("Nama bahan atau komponen"),
    cost: Rupiah.describe("Biaya per komponen (Rp)"),
  })
  .strict();

const OpexItem = z
  .object({
    name: NonEmptyString.describe("Jenis biaya operasional"),
    price: Rupiah.describe("Biaya per bulan (Rp)"),
  })
  .strict();

export const skemaFormulir = z
  .object({
    bizName: NonEmptyString.describe("Nama usaha atau produk"),

    capitalItems: z
      .array(CapitalItem)
      .default([])
      .describe("Daftar modal awal"),

    hppItems: z.array(HppItem).default([]).describe("Komponen HPP per batch"),

    outputPerBatch: z.coerce
      .number()
      .refine(Number.isFinite, "Angka tidak valid.")
      .min(1, "Minimal 1 unit per batch.")
      .max(10_000_000, "Nilainya terlalu besar.")
      .default(0),

    price: Rupiah.default(0).describe("Harga jual per unit (Rp)"),
    targetPerDay: Unit.default(0).describe("Target unit terjual per hari"),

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

/* ── Nilai Awal ────────────────────────────────────────────────────────── */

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
