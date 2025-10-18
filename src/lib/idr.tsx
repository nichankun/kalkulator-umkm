// 📁 lib/idr.ts
/**
 * 💰 Format angka ke mata uang Rupiah.
 * @param n - Angka yang akan diformat.
 * @param opts.withSymbol - Tambahkan simbol "Rp" (default: true).
 * @returns String dalam format mata uang Indonesia.
 */
export function formatRupiah(
  n: number,
  opts: { withSymbol?: boolean } = { withSymbol: true }
): string {
  if (!Number.isFinite(n)) return "-";

  const formatted = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);

  return opts.withSymbol ? formatted : formatted.replace("Rp", "").trim();
}

/**
 * 🔢 Format angka biasa dengan pemisah ribuan (tanpa simbol mata uang).
 * @param n - Angka yang akan diformat.
 * @returns String angka terformat, atau "-" jika tidak valid.
 */
export function formatAngka(n: number): string {
  if (!Number.isFinite(n)) return "-";

  return new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 0,
  }).format(n);
}
