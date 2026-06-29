import { COLORS } from "./colors";
import type {
  AllocationTarget,
  ChecklistSectionData,
  ReinvestmentRule,
  TabDef,
} from "./types";

/** Versement mensuel en FCFA (stratégie DCA). */
export const PMT = 50_000;

/** Première année du plan d'investissement (départ juillet). */
export const START_YEAR = 2026;

/** Rendement de dividende supposé, en fraction du capital. */
export const DIVIDEND_YIELD = 0.07;

/** Horizons mis en avant dans les tableaux et jalons (en années). */
export const MILESTONE_YEARS = [5, 10, 15, 20, 25, 30] as const;

/** Années affichées dans les projections détaillées. */
export const PROJ_YEARS = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 18, 20, 22, 25, 28, 30,
] as const;

export const ALLOCATION: AllocationTarget[] = [
  { name: "Sonatel", secteur: "Télécom", target: 30, color: COLORS.blue },
  { name: "Orange CI", secteur: "Télécom", target: 20, color: COLORS.orange },
  { name: "SG CI", secteur: "Banque", target: 15, color: COLORS.red },
  { name: "Ecobank CI", secteur: "Banque", target: 10, color: COLORS.teal },
  { name: "SICOR", secteur: "Agro", target: 10, color: COLORS.purple },
  { name: "Palmci", secteur: "Agro", target: 10, color: COLORS.green },
  { name: "Liquidités", secteur: "Cash", target: 5, color: COLORS.grey },
];

export const TABS: TabDef[] = [
  { id: "apercu", label: "🏠 Aperçu" },
  { id: "projections", label: "📈 Projections" },
  { id: "allocation", label: "🎯 Allocation" },
  { id: "dividendes", label: "💰 Dividendes" },
  { id: "checklist", label: "✅ Check-list" },
];

export const CHECKLIST_SECTIONS: ChecklistSectionData[] = [
  {
    title: "🗓️ Check-list mensuelle",
    color: COLORS.teal,
    items: [
      "Verser 50 000 FCFA sur Daba Finance",
      "Vérifier l'allocation réelle vs cible",
      "Acheter l'action la plus sous-pondérée",
      "Enregistrer l'achat dans le classeur Excel",
      "Vérifier si des dividendes ont été reçus",
    ],
  },
  {
    title: "📅 Check-list annuelle (janvier)",
    color: COLORS.blue,
    items: [
      "Calculer la performance totale (dividendes + plus-values latentes)",
      "Comparer chaque position à son allocation cible",
      "Identifier les valeurs à rééquilibrer (écart > 5 %)",
      "Lire les rapports annuels des 6 sociétés",
      "Vérifier l'actualité réglementaire BRVM / CREPMF",
      "Envisager d'augmenter le versement mensuel",
    ],
  },
  {
    title: "🌸 Saison dividendes (avril – juin)",
    color: COLORS.gold,
    items: [
      "Surveiller les annonces de dividendes des sociétés",
      "Vérifier les dates de détachement du coupon",
      "Réinvestir les dividendes dans la valeur sous-pondérée",
      "Documenter les montants reçus dans le classeur",
    ],
  },
  {
    title: "⚠️ Situations exceptionnelles",
    color: COLORS.red,
    items: [
      "Crise de marché : continuer le DCA – les baisses sont des opportunités",
      "Fusion / acquisition : réévaluer la position avec Daba Finance",
      "Cessation de dividende : surveiller sans vendre précipitamment",
      "Délisting d'une valeur : contacter Daba Finance immédiatement",
    ],
  },
];

export const REINVESTMENT_RULES: ReinvestmentRule[] = [
  {
    title: "Ne jamais retirer les dividendes",
    desc: "Laissez-les s'accumuler sur Daba Finance avec votre versement mensuel.",
  },
  {
    title: "Réinvestir dans la valeur la plus sous-pondérée",
    desc: "Utilisez les dividendes pour renforcer l'action la plus en retard.",
  },
  {
    title: "Documenter chaque réinvestissement",
    desc: "Notez la date, le montant, la société dans votre classeur Excel.",
  },
  {
    title: "Patience sur 30 ans",
    desc: "Les dividendes seront minimes les premières années, mais exponentiels à terme.",
  },
];
