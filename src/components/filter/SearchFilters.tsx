import { Button } from "@/components/ui/button";
import {
  FILTER_CAREER_LEVEL,
  FILTER_PUBLISHED,
  FILTER_REMOTE,
  FILTER_WORK_TYPE,
} from "@/constants/filter";
import { useFilterStore, type Filter } from "@/store/filter/useFilterStore";

type SearchFiltersProps = {
  filter: Filter;
};

const SearchFilters = ({ filter }: SearchFiltersProps) => {
  const setFilters = useFilterStore((state) => state.setFilters);

  return (
    <>
      <div>
        <p className="font-semibold text-sm">Veröffentlicht</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {FILTER_PUBLISHED.map(({ label, value }) => (
            <Button
              key={label}
              variant="filter"
              size="sm"
              data-state={filter.published === value ? "active" : "inactive"}
              onClick={() => setFilters({ published: value })}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>
      <div>
        <p className="font-semibold text-sm">Arbeitsplatz</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {FILTER_REMOTE.map(({ label, value }) => (
            <Button
              key={label}
              variant="filter"
              size="sm"
              data-state={filter.remote === value ? "active" : "inactive"}
              onClick={() => setFilters({ remote: value })}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>
      <div>
        <p className="font-semibold text-sm">Beschäftigungsart</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {FILTER_WORK_TYPE.map(({ label, value }) => (
            <Button
              key={value}
              variant="filter"
              size="sm"
              data-state={filter.work_type === value ? "active" : "inactive"}
              onClick={() => setFilters({ work_type: value })}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>
      <div>
        <p className="font-semibold text-sm">Karriere-Stufe</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {FILTER_CAREER_LEVEL.map(({ label, value }) => (
            <Button
              key={value}
              variant="filter"
              size="sm"
              data-state={filter.career_level === value ? "active" : "inactive"}
              onClick={() => setFilters({ career_level: value })}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>
    </>
  );
};
export default SearchFilters;
