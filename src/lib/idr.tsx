/**
 * Format angka ke mata uang Rupiah.
 * - withSymbol: tampilkan "Rp"
 * - compact: gunakan notasi singkat (K/M/B) untuk angka besar
 */
export function formatRupiah(
  n: number | string,
  opts: { withSymbol?: boolean; compact?: boolean } = { withSymbol: true }
): string {
  const num = typeof n === "string" ? Number(n.replace(/[^\d.-]/g, "")) : n;

  if (!Number.isFinite(num)) return "-";

  if (opts.compact) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
      notation: "compact",
      compactDisplay: "short",
    }).format(num);
  }

  const formatted = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(num);

  return opts.withSymbol ? formatted : formatted.replace(/^Rp\s?/, "").trim();
}

/**
 * Smart Rupiah: otomatis compact jika ≥ 1_000_000.
 */
export function formatRupiahSmart(
  n: number | string,
  opts: { withSymbol?: boolean } = { withSymbol: true }
): string {
  const num = typeof n === "string" ? Number(n.replace(/[^\d.-]/g, "")) : n;
  if (!Number.isFinite(num)) return "-";

  if (Math.abs(num) >= 1_000_000) {
    return formatRupiah(num, { ...opts, compact: true });
  }
  return formatRupiah(num, opts);
}

/**
 * Format angka biasa (tanpa simbol mata uang).
 */
export function formatAngka(n: number | string): string {
  const num = typeof n === "string" ? Number(n.replace(/[^\d.-]/g, "")) : n;
  if (!Number.isFinite(num)) return "-";

  return new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 0,
  }).format(num);
}
