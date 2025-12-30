import { fetchJobs } from "@/api/jobs";
import JobList from "@/components/job/JobList";
import SearchBar from "@/components/search/SearchBar";
import { useQuery } from "@tanstack/react-query";
import { useSearchStore } from "@/store/search/useSearchStore";
import Pagination from "@/components/search/Pagination";
import { usePagination } from "@/hooks/usePagination";
import { useEffect, useState } from "react";
import SearchFilters from "@/components/filter/SearchFilters";
import { useFilterStore } from "@/store/filter/useFilterStore";
useFilterStore;
import { useFilteredJobs } from "@/hooks/useFilteredJobs";
import ActiveFiltersBar from "@/components/filter/ActiveFiltersBar";
import MobileFilter from "@/components/filter/MobileFilter";
import { useSearchHistoryStore } from "@/store/searchHistory/useSearchHistoryStore";

const SearchPage = () => {
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const searchParams = useSearchStore((state) => state.searchParams);
  const filter = useFilterStore((state) => state.filter);
  const setSearchHistory = useSearchHistoryStore(
    (state) => state.setSearchHistory
  );

  const { data, isLoading, error } = useQuery({
    queryKey: ["jobs"],
    queryFn: fetchJobs,
  });

  const jobQuery = searchParams?.job.toLowerCase() ?? "";
  const locationQuery = searchParams?.location.toLowerCase() ?? "";

  const filteredBySearch = data?.filter((job) => {
    if (!searchParams.job && !searchParams.location) return true;

    const matchesJob =
      job.title.toLowerCase().includes(jobQuery) ||
      job.company_name.toLocaleLowerCase().includes(jobQuery) ||
      job.slug.toLowerCase().includes(jobQuery);

    const matchesLocation =
      !locationQuery || job.location.toLowerCase().includes(locationQuery);

    return matchesJob && matchesLocation;
  });

  const firstHistoryResult = (filteredBySearch ?? [])[0]?.title;

  useEffect(() => {
    if (!firstHistoryResult?.trim()) return;

    setSearchHistory(firstHistoryResult);
  }, [searchParams]);

  console.log("TEST", firstHistoryResult);
  

  const filteredJobs = useFilteredJobs(filteredBySearch ?? [], filter);

  const { currentPage, setCurrentPage, totalPages, pageData } = usePagination(
    filteredJobs ?? []
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchParams]);

  console.log(filteredJobs);
  console.log(searchParams);
  console.log(filter);

  return (
    <>
      <section className="mt-10 max-w-lg mx-auto">
        <SearchBar />
      </section>

      <section className="mt-10">
        <div className="flex gap-8">
          <aside className="hidden lg:flex max-w-80 flex-col gap-8 text-sm px-4">
            <SearchFilters filter={filter} />
          </aside>

          <div className="w-full">
            <div className="mb-4 overflow-x-auto no-scrollbar">
              <ActiveFiltersBar
                filter={filter}
                onOpen={() => setMobileFilterOpen(true)}
              />
            </div>

            <div>
              <JobList jobs={pageData ?? []} searchParams={searchParams} />
            </div>
            <div className="flex justify-center my-8">
              <Pagination
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                prev={() => setCurrentPage((p) => Math.max(1, p - 1))}
                next={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                totalPages={totalPages}
              />
            </div>
          </div>
        </div>
      </section>

      <MobileFilter
        filter={filter}
        onClose={() => setMobileFilterOpen(false)}
        mobileFilter={mobileFilterOpen}
        jobs={filteredJobs}
      />
    </>
  );
};
export default SearchPage;
