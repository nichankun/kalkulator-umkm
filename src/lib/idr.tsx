/**
 * Format angka ke Rupiah.
 * - withSymbol: tampilkan "Rp"
 * - compact: jika true → pakai notasi singkat (K/M/B), jika false → format penuh
 */
export function formatRupiah(
  n: number | string,
  opts: { withSymbol?: boolean; compact?: boolean } = {}
): string {
  const num = typeof n === "string" ? Number(n.replace(/[^\d.-]/g, "")) : n;
  if (!Number.isFinite(num)) return "-";

  const withSymbol = opts.withSymbol ?? true;
  const useCompact = opts.compact === true; // ✅ hanya compact jika benar-benar diminta

  if (useCompact) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
      notation: "compact",
      compactDisplay: "short",
    }).format(num);
  }

  // ✅ Format penuh selalu
  const formatted = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
    notation: "standard", // <- penting: pakai standard agar tidak pernah "jt"
  }).format(num);

  return withSymbol ? formatted : formatted.replace(/^Rp\s?/, "").trim();
}

/**
 * Format Rupiah penuh tanpa pembulatan otomatis.
 * (tidak akan pernah jadi "jt" atau "M")
 */
export function formatRupiahFull(
  n: number | string,
  opts: { withSymbol?: boolean } = {}
): string {
  return formatRupiah(n, {
    withSymbol: opts.withSymbol ?? true,
    compact: false,
  });
}

/** Format angka biasa (tanpa simbol mata uang). */
export function formatAngka(n: number | string): string {
  const num = typeof n === "string" ? Number(n.replace(/[^\d.-]/g, "")) : n;
  if (!Number.isFinite(num)) return "-";
  return new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 0,
    notation: "standard", // ✅ pastikan tidak pernah compact
  }).format(num);
}
