"use client";

import { useState } from "react";
import type { ChecklistSectionData } from "../../../types";
import { Card } from "../../ui/card";

interface ChecklistSectionProps {
  section: ChecklistSectionData;
}

/** Une section de check-list avec ses cases à cocher (état local). */
export function ChecklistSection({ section }: ChecklistSectionProps) {
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const toggle = (i: number) => setChecked((c) => ({ ...c, [i]: !c[i] }));

  return (
    <Card>
      <div
        className="mb-3 rounded-lg px-3.5 py-2 text-[13px] font-bold text-white"
        style={{ background: section.color }}
      >
        {section.title}
      </div>
      {section.items.map((item, i) => (
        <label
          key={item}
          className={`mb-1 flex cursor-pointer items-start gap-2.5 rounded-lg px-2 py-1.5 transition-colors ${
            checked[i] ? "bg-[#F0FDF4]" : "bg-transparent"
          }`}
        >
          <input
            type="checkbox"
            checked={!!checked[i]}
            onChange={() => toggle(i)}
            className="mt-0.5 h-4 w-4 accent-brand-teal"
          />
          <span
            className={`text-[13px] ${
              checked[i] ? "text-slate-400 line-through" : "text-slate-700"
            }`}
          >
            {item}
          </span>
        </label>
      ))}
    </Card>
  );
}
