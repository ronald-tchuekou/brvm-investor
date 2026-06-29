import { DIVIDEND_YIELD, PMT, PROJ_YEARS, START_YEAR } from "./constants";
import type { MonthlyRow, ProjectionRow } from "./types";
import { futureValue } from "./utils/finance";

/** Projections annuelles multi-scénarios (8 / 10 / 12 / 15 %/an). */
export const PROJ_DATA: ProjectionRow[] = PROJ_YEARS.map((yr) => ({
  year: yr,
  label: `An ${yr}`,
  investi: PMT * yr * 12,
  s8: futureValue(0.08, yr * 12),
  s10: futureValue(0.1, yr * 12),
  s12: futureValue(0.12, yr * 12),
  s15: futureValue(0.15, yr * 12),
  div10: (futureValue(0.1, yr * 12) * DIVIDEND_YIELD) / 12,
}));

/** Évolution mois par mois (agrégée par année) sur 30 ans. */
export const MONTHLY_DATA: MonthlyRow[] = Array.from({ length: 31 }, (_, i) => ({
  date: START_YEAR + i,
  investi: PMT * i * 12,
  s8: futureValue(0.08, i * 12),
  s10: futureValue(0.1, i * 12),
  s12: futureValue(0.12, i * 12),
}));
