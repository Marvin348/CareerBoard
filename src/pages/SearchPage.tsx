import { fetchJobs } from "@/api/jobs";
import JobList from "@/components/job/JobList";
import SearchBar from "@/components/search/SearchBar";
import { Spinner } from "@/components/ui/spinner";
import { useQuery } from "@tanstack/react-query";
import { useSearchStore } from "@/store/search/useSearchStore";
import Pagination from "@/components/search/Pagination";
import { usePagination } from "@/hooks/usePagination";
import { useEffect } from "react";

const SearchPage = () => {
  const searchParams = useSearchStore((state) => state.searchParams);
  const serSearchParams = useSearchStore((state) => state.setSearchParams)

  const { data, isLoading, error } = useQuery({
    queryKey: ["jobs"],
    queryFn: fetchJobs,
  });

  // if (isLoading) return <Spinner />;

  console.log(data);
  console.log(searchParams);

  const jobQuery = searchParams?.job.toLowerCase() ?? "";
  const locationQuery = searchParams?.location.toLowerCase() ?? "";

  const filteredJobs = data?.filter((job) => {
    if (!searchParams.job && !searchParams.location) return true;

    const matchesJob =
      job.title.toLowerCase().includes(jobQuery) ||
      job.company_name.toLocaleLowerCase().includes(jobQuery) ||
      job.slug.toLowerCase().includes(jobQuery);

    const matchesLocation =
      !locationQuery || job.location.toLowerCase().includes(locationQuery);

    return matchesJob && matchesLocation;
  });

  const { currentPage, setCurrentPage, totalPages, pageData } = usePagination(
    filteredJobs ?? []
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchParams]);

  return (
    <>
      <div>SearchPage</div>
      <section className="max-w-lg mx-auto">
        <SearchBar />
      </section>

      <section className="mt-10">
        <JobList jobs={pageData ?? []} searchParams={searchParams} />
      </section>

      <div className="flex justify-center my-4">
        <Pagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          prev={() => setCurrentPage((p) => Math.max(1, p - 1))}
          next={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
          totalPages={totalPages}
        />
      </div>
    </>
  );
};
export default SearchPage;
