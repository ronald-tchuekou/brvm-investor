import { CHECKLIST_SECTIONS } from "../../../constants";
import { ChecklistSection } from "./checklist-section";

/** Onglet « Check-list » : sections de suivi mensuel, annuel et exceptionnel. */
export function ChecklistTab() {
  return (
    <>
      {CHECKLIST_SECTIONS.map((section) => (
        <ChecklistSection key={section.title} section={section} />
      ))}
    </>
  );
}
