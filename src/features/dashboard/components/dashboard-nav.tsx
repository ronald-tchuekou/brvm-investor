import type { TabDef, TabId } from "../types";

interface DashboardNavProps {
  tabs: TabDef[];
  active: TabId;
  onChange: (id: TabId) => void;
}

/** Barre d'onglets collante en haut de l'écran. */
export function DashboardNav({ tabs, active, onChange }: DashboardNavProps) {
  return (
    <nav className="sticky top-0 z-20 flex overflow-x-auto border-b border-slate-200 bg-white">
      {tabs.map((t) => {
        const isActive = t.id === active;
        return (
          <button
            key={t.id}
            onClick={() => onChange(t.id)}
            className={`whitespace-nowrap border-b-[2.5px] px-4 py-3 text-[13px] font-semibold transition-all ${
              isActive
                ? "border-brand-teal bg-[#E8F4FD] text-brand-teal"
                : "border-transparent bg-transparent text-slate-500"
            }`}
          >
            {t.label}
          </button>
        );
      })}
    </nav>
  );
}
