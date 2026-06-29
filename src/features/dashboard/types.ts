/** Position cible du portefeuille avec son allocation visée. */
export interface AllocationTarget {
  name: string;
  secteur: string;
  /** Pourcentage cible de l'allocation. */
  target: number;
  /** Couleur de marque (valeur hex) associée à la valeur. */
  color: string;
}

/** Position cible enrichie de l'allocation réelle saisie par l'utilisateur. */
export interface AllocationReal extends AllocationTarget {
  /** Pourcentage réel dans le portefeuille. */
  real: number;
  /** Écart (réel − cible) en points de pourcentage. */
  ecart: number;
}

/** Section de la check-list de suivi. */
export interface ChecklistSectionData {
  title: string;
  color: string;
  items: string[];
}

/** Règle de réinvestissement des dividendes. */
export interface ReinvestmentRule {
  title: string;
  desc: string;
}

/** Ligne de projection annuelle multi-scénarios. */
export interface ProjectionRow {
  year: number;
  label: string;
  investi: number;
  s8: number;
  s10: number;
  s12: number;
  s15: number;
  /** Dividende mensuel estimé pour le scénario central (10 %/an). */
  div10: number;
}

/** Point de la courbe d'évolution mensuelle (axe = année calendaire). */
export interface MonthlyRow {
  date: number;
  investi: number;
  s8: number;
  s10: number;
  s12: number;
}

export type TabId =
  | "apercu"
  | "projections"
  | "allocation"
  | "dividendes"
  | "checklist";

export interface TabDef {
  id: TabId;
  label: string;
}
