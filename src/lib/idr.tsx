/**
 * Format angka ke Rupiah.
 * - withSymbol: tampilkan "Rp"
 * - compact:
 *    - true  → pakai notasi singkat (K/M/B/T)
 *    - false → format penuh
 *    - undefined → otomatis compact jika ≥ 1_000_000
 */
export function formatRupiah(
  n: number | string,
  opts: { withSymbol?: boolean; compact?: boolean } = {}
): string {
  const num = typeof n === "string" ? Number(n.replace(/[^\d.-]/g, "")) : n;
  if (!Number.isFinite(num)) return "-";

  const withSymbol = opts.withSymbol ?? true;
  const threshold = 1_000_000;
  const useCompact = opts.compact ?? Math.abs(num) >= threshold;

  if (useCompact) {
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

  return withSymbol ? formatted : formatted.replace(/^Rp\s?/, "").trim();
}

/** Otomatis compact jika ≥ 1_000_000. */
export function formatRupiahSmart(
  n: number | string,
  opts: { withSymbol?: boolean } = {}
): string {
  return formatRupiah(n, {
    withSymbol: opts.withSymbol ?? true,
    compact: undefined,
  });
}

/** Format angka biasa (tanpa simbol). */
export function formatAngka(n: number | string): string {
  const num = typeof n === "string" ? Number(n.replace(/[^\d.-]/g, "")) : n;
  if (!Number.isFinite(num)) return "-";
  return new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 }).format(
    num
  );
}
