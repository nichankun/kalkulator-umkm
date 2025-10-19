/**
 * 💰 Format angka ke mata uang Rupiah.
 */
export function formatRupiah(
  n: number | string,
  opts: { withSymbol?: boolean; compact?: boolean } = { withSymbol: true }
): string {
  const num = typeof n === "string" ? Number(n.replace(/[^\d.-]/g, "")) : n;

  if (!Number.isFinite(num)) return "-";

  // ✨ Mode ringkas
  if (opts.compact) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
      notation: "compact",
      compactDisplay: "short",
    }).format(num);
  }

  // 🪄 Format normal
  const formatted = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(num);

  return opts.withSymbol ? formatted : formatted.replace("Rp", "").trim();
}

/**
 * 🧠 Format rupiah otomatis — pakai format ringkas jika jumlah besar (> 1 juta),
 * dan pakai format penuh jika kecil.
 */
export function formatRupiahSmart(
  n: number | string,
  opts: { withSymbol?: boolean } = { withSymbol: true }
): string {
  const num = typeof n === "string" ? Number(n.replace(/[^\d.-]/g, "")) : n;
  if (!Number.isFinite(num)) return "-";

  // 💡 Kalau di atas 1 juta → pakai compact
  if (Math.abs(num) >= 1_000_000) {
    return formatRupiah(num, { ...opts, compact: true });
  }

  // 🪙 Kalau kecil → pakai format biasa
  return formatRupiah(num, opts);
}

/**
 * 🔢 Format angka biasa (tanpa simbol mata uang).
 */
export function formatAngka(n: number | string): string {
  const num = typeof n === "string" ? Number(n.replace(/[^\d.-]/g, "")) : n;
  if (!Number.isFinite(num)) return "-";

  return new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 0,
  }).format(num);
}
