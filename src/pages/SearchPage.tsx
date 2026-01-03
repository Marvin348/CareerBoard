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
import { Spinner } from "@/components/ui/spinner";
import ErrorMessage from "@/components/ErrorMessage";
import { useSearchJobs } from "@/hooks/useSearchJobs";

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

  const searchedJobs = useSearchJobs(data ?? [], searchParams);
  const filteredJobs = useFilteredJobs(searchedJobs, filter);

  const firstHistoryResult = searchedJobs[0]?.title;
  useEffect(() => {
    if (!firstHistoryResult?.trim()) return;

    setSearchHistory(firstHistoryResult);
  }, [searchParams]);

  const { currentPage, setCurrentPage, totalPages, pageData } = usePagination(
    filteredJobs ?? []
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchParams]);

  console.log("firstHistoryResult", firstHistoryResult);
  console.log(filteredJobs);
  console.log(searchParams);
  console.log("filter", filter);

  if (isLoading || !data)
    return (
      <div className="flex flex-1 items-center justify-center">
        <Spinner className="size-8 text-custom" />
      </div>
    );

  if (error) {
    return <ErrorMessage />;
  }

  return (
    <>
      <section className="mt-10 w-full max-w-lg mx-auto">
        <SearchBar />
      </section>

      <section className="mt-10">
        <div className="flex gap-8">
          <aside className="hidden lg:flex max-w-80 flex-col gap-8 text-sm px-4">
            <SearchFilters filter={filter} />
          </aside>

          <div className="w-full">
            <div className="mb-4">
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
