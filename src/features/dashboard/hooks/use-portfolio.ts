"use client";

import { useMemo, useState } from "react";
import { ALLOCATION } from "../constants";
import type { AllocationReal } from "../types";

/**
 * Gère la saisie de la valeur de chaque position et en dérive l'allocation
 * réelle, l'écart à la cible et la prochaine valeur à renforcer.
 */
export function usePortfolio() {
  const [portfolio, setPortfolio] = useState<Record<string, number>>(() =>
    Object.fromEntries(ALLOCATION.map((s) => [s.name, 0])),
  );

  const setPosition = (name: string, value: number) =>
    setPortfolio((p) => ({ ...p, [name]: value }));

  const total = useMemo(
    () => Object.values(portfolio).reduce((a, b) => a + b, 0),
    [portfolio],
  );

  const allocReal = useMemo<AllocationReal[]>(
    () =>
      ALLOCATION.map((s) => {
        const real = total > 0 ? (portfolio[s.name] / total) * 100 : 0;
        return { ...s, real, ecart: total > 0 ? real - s.target : -s.target };
      }),
    [portfolio, total],
  );

  const nextToBuy = useMemo(
    () => [...allocReal].sort((a, b) => a.ecart - b.ecart)[0],
    [allocReal],
  );

  return { portfolio, setPosition, total, allocReal, nextToBuy };
}
