import { X } from "lucide-react";
import SearchFilters from "./SearchFilters";
import type { Filter } from "@/store/filter/useFilterStore";
import { Button } from "../ui/button";
import type { Job } from "@/api/jobs";

type MobileFilterProps = {
  filter: Filter;
  onClose: () => void;
  mobileFilter: boolean;
  jobs: Job[];
};

const MobileFilter = ({
  filter,
  onClose,
  mobileFilter,
  jobs,
}: MobileFilterProps) => {
  const jobCount = jobs.length;
  return (
    <>
      <div
        className={`overlay ${
          mobileFilter
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      ></div>
      <div
        className={`fixed bottom-0 left-0 right-0 p-4 h-140  rounded-t-2xl bg-white overflow-y-auto z-100 transform transition-transform duration-200 ease-in-out ${
          mobileFilter ? "translate-y-0 visible" : "translate-y-full invisible"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-xl">Filter</h3>
          <button onClick={onClose}>
            <X size="20" />
          </button>
        </div>

        <div className="mt-4 flex items-center justify-center">
          <Button size="lg" onClick={onClose}>
            {jobCount} Jobs anzeigen
          </Button>
        </div>

        <div className="mt-8 flex flex-col gap-6">
          <SearchFilters filter={filter} />
        </div>
      </div>
    </>
  );
};
export default MobileFilter;
