import { PMT } from "../constants";

/**
 * Valeur future d'un versement mensuel constant (`PMT`) capitalisé à un taux
 * annuel `rAnnual` sur `n` mois.
 */
export function futureValue(rAnnual: number, n: number): number {
  const r = rAnnual / 12;
  if (r === 0) return PMT * n;
  return (PMT * (Math.pow(1 + r, n) - 1)) / r;
}
