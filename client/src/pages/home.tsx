import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Hero } from "@/components/hero";
import { JobCard } from "@/components/job-card";
import { JobCardSkeleton } from "@/components/job-card-skeleton";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, AlertCircle, Briefcase } from "lucide-react";
import type { Job, JobSearchResponse } from "@shared/schema";

export default function Home() {
  const [searchParams, setSearchParams] = useState({
    what: "",
    where: "",
    page: 1,
  });
  const [accumulatedJobs, setAccumulatedJobs] = useState<Job[]>([]);
  const [searchKey, setSearchKey] = useState(0);

  const { data, isLoading, isError, isFetching } = useQuery<JobSearchResponse>({
    queryKey: [
      "/api/jobs",
      searchParams.what,
      searchParams.where,
      searchParams.page,
      searchKey,
    ],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (searchParams.what) params.set("what", searchParams.what);
      if (searchParams.where) params.set("where", searchParams.where);
      params.set("page", searchParams.page.toString());
      params.set("results_per_page", "20");

      const res = await fetch(`/api/jobs?${params}`);
      if (!res.ok) {
        throw new Error("Failed to fetch jobs");
      }
      return res.json();
    },
  });

  useEffect(() => {
    if (data?.results) {
      if (searchParams.page === 1) {
        setAccumulatedJobs(data.results);
      } else {
        setAccumulatedJobs((prev) => {
          const existingIds = new Set(prev.map((j) => j.id));
          const newJobs = data.results.filter((j) => !existingIds.has(j.id));
          return [...prev, ...newJobs];
        });
      }
    }
  }, [data, searchParams.page]);

  const handleSearch = (what: string, where: string) => {
    setAccumulatedJobs([]);
    setSearchParams({ what, where, page: 1 });
    setSearchKey((prev) => prev + 1);
  };

  const loadMore = () => {
    setSearchParams((prev) => ({ ...prev, page: prev.page + 1 }));
  };

  const clearSearch = () => {
    setAccumulatedJobs([]);
    setSearchParams({ what: "", where: "", page: 1 });
    setSearchKey((prev) => prev + 1);
  };

  const totalCount = data?.count || 0;
  const hasMore = accumulatedJobs.length < totalCount && accumulatedJobs.length > 0;
  const isInitialLoading = isLoading && searchParams.page === 1;

  return (
    <main>
      <Hero
        onSearch={handleSearch}
        initialWhat={searchParams.what}
        initialWhere={searchParams.where}
      />

      <section className="container mx-auto px-4 py-12">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold" data-testid="text-results-heading">
              {searchParams.what || searchParams.where
                ? "Search Results"
                : "Latest Remote Jobs"}
            </h2>
            {!isInitialLoading && (
              <p className="mt-1 text-sm text-muted-foreground" data-testid="text-job-count">
                {totalCount.toLocaleString()} jobs found
                {accumulatedJobs.length > 0 && accumulatedJobs.length < totalCount && (
                  <span> (showing {accumulatedJobs.length})</span>
                )}
              </p>
            )}
          </div>

          {(searchParams.what || searchParams.where) && (
            <Button
              variant="outline"
              onClick={clearSearch}
              data-testid="button-clear-search"
            >
              Clear Search
            </Button>
          )}
        </div>

        {isError && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Failed to load jobs. Please try again later.
            </AlertDescription>
          </Alert>
        )}

        {isInitialLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <JobCardSkeleton key={i} />
            ))}
          </div>
        ) : accumulatedJobs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-4 rounded-full bg-muted p-4">
              <Briefcase className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold">No jobs found</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Try adjusting your search criteria or browse all jobs
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={clearSearch}
              data-testid="button-browse-all"
            >
              Browse All Jobs
            </Button>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {accumulatedJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>

            {hasMore && (
              <div className="mt-8 flex justify-center">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={loadMore}
                  disabled={isFetching}
                  data-testid="button-load-more"
                >
                  {isFetching ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Loading...
                    </>
                  ) : (
                    "Load More Jobs"
                  )}
                </Button>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}
