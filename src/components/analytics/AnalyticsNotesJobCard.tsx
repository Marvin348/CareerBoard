import { Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { JobWithNotes } from "@/types/analytics";

type AnalyticsNotesJobCardProps = {
  job: JobWithNotes;
  onRemove: () => void;
};

const AnalyticsNotesJobCard = ({
  job,
  onRemove,
}: AnalyticsNotesJobCardProps) => {
  const { title, location } = job;

  return (
    <>
      <div className="flex items-center justify-center size-12 bg-gray-100 rounded-md">
        <Building2 className="text-gray-600" />
      </div>
      <div className="flex-1">
        <p className="font-medium">{title}</p>
        <div>
          <p className="text-sm">{location}</p>
          <p>{}</p>
        </div>
      </div>
      <Button size="sm" onClick={onRemove}>
        Entfernen
      </Button>
    </>
  );
};
export default AnalyticsNotesJobCard;
