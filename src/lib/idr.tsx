// 📁 lib/idr.ts
export function formatRupiah(
  n: number,
  opts: { withSymbol?: boolean } = { withSymbol: true }
) {
  if (!Number.isFinite(n)) return "-";
  const formatted = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
  return opts.withSymbol ? formatted : formatted.replace("Rp", "").trim();
}

export function formatAngka(n: number) {
  if (!Number.isFinite(n)) return "-";
  return new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 0,
  }).format(n);
}
