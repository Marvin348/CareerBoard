import { Button } from "@/components/ui/button";
import {
  FILTER_CAREER_LEVEL,
  FILTER_PUBLISHED,
  FILTER_REMOTE,
  FILTER_WORK_TYPE,
} from "@/constants/filter";
import type { Filter } from "@/store/filter/useFilterStore";
import { X, CornerUpLeft, SlidersHorizontal } from "lucide-react";
import { useFilterStore } from "@/store/filter/useFilterStore";

type ActiveFiltersBarProps = {
  filter: Filter;
  onOpen: () => void;
};

const ActiveFiltersBar = ({ filter, onOpen }: ActiveFiltersBarProps) => {
  const clearFilters = useFilterStore((state) => state.clearFilters);
  const removeFilter = useFilterStore((state) => state.removeFilter);

  const activePublished = FILTER_PUBLISHED.find(
    ({ value }) => value === filter.published
  );
  const activeCareerLevel = FILTER_CAREER_LEVEL.find(
    ({ value }) => value === filter.career_level
  );
  const activeRemote = FILTER_REMOTE.find(
    ({ value }) => value === filter.remote
  );
  const activeWorkType = FILTER_WORK_TYPE.find(
    ({ value }) => value === filter.work_type
  );

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="filter"
        size="sm"
        data-state="active"
        className="flex lg:hidden items-center justify-center"
        onClick={onOpen}
      >
        <span className="flex items-center justify-center bg-white rounded-full size-5 text-xs font-semibold">
          {Object.keys(filter).length}
        </span>{" "}
        <SlidersHorizontal />
      </Button>

      {Object.keys(filter).length > 0 && (
        <>
          {activePublished && (
            <Button
              key={activePublished.value}
              variant="filter"
              size="sm"
              data-state="active"
              onClick={() => removeFilter("published")}
            >
              {activePublished.label} <X />
            </Button>
          )}

          {activeCareerLevel && (
            <Button
              key={activeCareerLevel.value}
              variant="filter"
              size="sm"
              data-state="active"
              onClick={() => removeFilter("career_level")}
            >
              {activeCareerLevel.label} <X />{" "}
            </Button>
          )}

          {activeRemote && (
            <Button
              key={activeRemote.label}
              variant="filter"
              size="sm"
              data-state="active"
              onClick={() => removeFilter("remote")}
            >
              {activeRemote.label} <X />
            </Button>
          )}

          {activeWorkType && (
            <Button
              key={activeWorkType.value}
              variant="filter"
              size="sm"
              data-state="active"
              onClick={() => removeFilter("work_type")}
            >
              {activeWorkType.label} <X />
            </Button>
          )}

          <Button
            variant="filter"
            size="sm"
            className="font-semibold bg-custom text-white border-transparent"
            onClick={() => clearFilters()}
          >
            <CornerUpLeft /> Filter entfernen
          </Button>
        </>
      )}
    </div>
  );
};
export default ActiveFiltersBar;
