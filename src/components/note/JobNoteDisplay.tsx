import { ChevronUp } from "lucide-react";
import { useState } from "react";

type JobNoteDisplayProps = {
  note?: string;
};

const JobNoteDisplay = ({ note }: JobNoteDisplayProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        className={`flex items-center gap-1 text-gray-700 text-sm font-medium`}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        Notizen anzeigen{" "}
        <ChevronUp
          className={`transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      {isOpen && (
        <div>
          {note ? (
            <p className="text-custom font-semibold">{note}</p>
          ) : (
            <p className="text-sm text-gray-400">Keine Notizen hinzugefügt</p>
          )}
        </div>
      )}
    </>
  );
};
export default JobNoteDisplay;
