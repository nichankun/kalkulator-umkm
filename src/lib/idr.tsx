// src/lib/idr.ts
export function formatRupiah(
  n: number | string,
  opts: { withSymbol?: boolean; compact?: boolean } = {}
): string {
  const num = typeof n === "string" ? Number(n.replace(/[^\d.-]/g, "")) : n;
  if (!Number.isFinite(num)) return "-";

  const withSymbol = opts.withSymbol ?? true;
  const useCompact = opts.compact === true;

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
    notation: "standard",
  }).format(num);

  return withSymbol ? formatted : formatted.replace(/^Rp\s?/, "").trim();
}

export function formatRupiahFull(
  n: number | string,
  opts: { withSymbol?: boolean } = {}
): string {
  return formatRupiah(n, {
    withSymbol: opts.withSymbol ?? true,
    compact: false,
  });
}

export function formatAngka(n: number | string): string {
  const num = typeof n === "string" ? Number(n.replace(/[^\d.-]/g, "")) : n;
  if (!Number.isFinite(num)) return "-";
  return new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 0,
    notation: "standard",
  }).format(num);
}
