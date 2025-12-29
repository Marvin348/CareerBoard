import type { JobNote } from "@/store/notes/useNotesStore";
import { ChevronUp } from "lucide-react";
import { useState } from "react";

type JobNoteDisplayProps = {
  selectedNotes: JobNote[];
};

const JobNoteDisplay = ({ selectedNotes }: JobNoteDisplayProps) => {
  const [isOpen, setIsOpen] = useState(false);

  console.log(selectedNotes);

  return (
    <>
      <button
        className={`flex items-center gap-1 text-gray-700 text-sm font-medium`}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        Notizen anzeigen
        <ChevronUp
          className={`transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      {isOpen &&
        (selectedNotes.length > 0 ? (
          selectedNotes.map(({ note, createdAt }) => (
            <div key={createdAt}>
              <p className="text-custom font-semibold">{note}</p>
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-400">Keine Notizen hinzugefügt</p>
        ))}
    </>
  );
};
export default JobNoteDisplay;
