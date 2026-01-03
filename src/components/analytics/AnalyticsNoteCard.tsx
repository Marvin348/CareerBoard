import type { JobNote } from "@/store/notes/useNotesStore";
import { formatDateDE } from "@/utils/formatDate";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

type AnalyticsNoteCardProps = {
  notes: JobNote;
  onRemove: () => void;
};
const AnalyticsNoteCard = ({ notes, onRemove }: AnalyticsNoteCardProps) => {
  const { createdAt, note } = notes;

  return (
    <>
      <div>
        <p className="mb-1 text-muted-foreground font-medium text-sm">
          {formatDateDE(createdAt)}
        </p>
        <p className="flex-1 text-custom font-semibold">{note}</p>
      </div>
      <Button
        size="icon-sm"
        variant="outline"
        className="rounded-full"
        onClick={onRemove}
      >
        <X size={15} className="text-muted-foreground" />
      </Button>
    </>
  );
};
export default AnalyticsNoteCard;
