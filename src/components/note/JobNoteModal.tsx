import { Button } from "@/components/ui/button";
import { useNotesStore } from "@/store/notes/useNotesStore";
import { useState } from "react";

type JobNoteModalProps = {
  onClose: () => void;
  jobSlug: string;
};

const JobNoteModal = ({ onClose, jobSlug }: JobNoteModalProps) => {
  const [noteInput, setNoteInput] = useState("");
  const setJobNote = useNotesStore((state) => state.setJobNote);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!noteInput.trim()) return;

    setJobNote(jobSlug, noteInput);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center px-8">
      <div className="bg-white w-110 p-4 rounded-xl">
        <h3 className="font-semibold mb-2">Notiz hinzufügen</h3>
        <form onSubmit={handleSubmit}>
          <textarea
            className="w-full h-40 border resize-none rounded-xl p-2"
            value={noteInput}
            onChange={(e) => setNoteInput(e.target.value)}
          />
          <div className="flex items-center justify-between mt-2">
            <Button
              variant="outline"
              type="button"
              className="rounded-full"
              onClick={onClose}
            >
              Abbrechen
            </Button>
            <Button
              variant="outline"
              type="submit"
              className="rounded-full text-white border-none bg-custom hover:bg-custom/95 hover:text-white"
            >
              Speichern
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default JobNoteModal;
