/** Format compact : 1 234 567 → « 1.2 M », 12 000 → « 12 K ». */
export function fmtCompact(v: number): string {
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)} M`;
  if (v >= 1_000) return `${(v / 1_000).toFixed(0)} K`;
  return Math.round(v).toString();
}

/** Format complet avec séparateurs de milliers (locale fr-FR). */
export function fmtFull(v: number): string {
  return new Intl.NumberFormat("fr-FR").format(Math.round(v));
}
