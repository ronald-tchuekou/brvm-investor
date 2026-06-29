"use client";

import { usePortfolio } from "../../../hooks/use-portfolio";
import { InfoBanner } from "../../ui/info-banner";
import { AllocationBars } from "./allocation-bars";
import { NextToBuyCard } from "./next-to-buy-card";
import { PositionInputs } from "./position-inputs";
import { TargetPie } from "./target-pie";

/** Onglet « Allocation » : saisie des positions et comparaison à la cible. */
export function AllocationTab() {
  const { portfolio, setPosition, total, allocReal, nextToBuy } = usePortfolio();

  return (
    <>
      <InfoBanner variant="blue">
        💡 Entrez la valeur actuelle de chaque position pour visualiser
        l&apos;écart avec votre cible.
      </InfoBanner>

      <PositionInputs portfolio={portfolio} onChange={setPosition} />

      {total > 0 && (
        <>
          <AllocationBars allocReal={allocReal} />
          <NextToBuyCard item={nextToBuy} />
        </>
      )}

      <TargetPie />
    </>
  );
}
