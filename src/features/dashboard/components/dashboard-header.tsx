/** En-tête de l'application : titre et résumé de la stratégie. */
export function DashboardHeader() {
  return (
    <header className="bg-linear-to-br from-brand-navy to-brand-blue px-5 py-4 text-white">
      <div className="mx-auto max-w-225">
        <h1 className="m-0 text-xl font-extrabold tracking-[0.3px]">
          🏦 Pack Investisseur BRVM – 30 ans
        </h1>
        <p className="mt-1 text-xs opacity-70">
          DCA 50 000 FCFA/mois · Juillet 2026 → Juin 2056 · Daba Finance
        </p>
      </div>
    </header>
  );
}
