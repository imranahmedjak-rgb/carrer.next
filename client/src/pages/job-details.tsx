import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  ArrowLeft,
  Building2,
  MapPin,
  Clock,
  DollarSign,
  ExternalLink,
  Briefcase,
  AlertCircle,
  Share2,
} from "lucide-react";
import type { Job } from "@shared/schema";

function formatSalary(min?: number | null, max?: number | null): string | null {
  if (!min && !max) return null;

  const formatNum = (n: number) => {
    if (n >= 1000) {
      return `$${(n / 1000).toFixed(0)}k`;
    }
    return `$${n.toLocaleString()}`;
  };

  if (min && max) {
    return `${formatNum(min)} - ${formatNum(max)} per year`;
  }
  if (min) return `From ${formatNum(min)} per year`;
  if (max) return `Up to ${formatNum(max)} per year`;
  return null;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function JobDetails() {
  const [match, params] = useRoute("/job/:id");
  const jobId = params?.id;

  const { data: job, isLoading, isError } = useQuery<Job>({
    queryKey: ["/api/jobs", jobId],
    queryFn: async () => {
      const res = await fetch(`/api/jobs/${jobId}`);
      if (!res.ok) {
        throw new Error("Failed to fetch job details");
      }
      return res.json();
    },
    enabled: !!jobId,
  });

  if (isLoading) {
    return (
      <main className="container mx-auto px-4 py-8">
        <Skeleton className="mb-6 h-8 w-32" />
        <Card>
          <CardHeader className="space-y-4">
            <div className="flex gap-2">
              <Skeleton className="h-6 w-16" />
              <Skeleton className="h-6 w-20" />
            </div>
            <Skeleton className="h-8 w-3/4" />
            <div className="flex flex-wrap gap-4">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-5 w-28" />
              <Skeleton className="h-5 w-36" />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </CardContent>
        </Card>
      </main>
    );
  }

  if (isError || !job) {
    return (
      <main className="container mx-auto px-4 py-8">
        <Link href="/">
          <Button variant="ghost" className="mb-6 gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Jobs
          </Button>
        </Link>
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Failed to load job details. The job may no longer be available.
          </AlertDescription>
        </Alert>
      </main>
    );
  }

  const salary = formatSalary(job.salary_min, job.salary_max);
  const isRemote =
    job.location.display_name.toLowerCase().includes("remote") ||
    job.title.toLowerCase().includes("remote");

  const handleShare = async () => {
    try {
      await navigator.share({
        title: job.title,
        text: `Check out this job at ${job.company.display_name}`,
        url: window.location.href,
      });
    } catch {
      await navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <main className="container mx-auto px-4 py-8">
      <Link href="/">
        <Button variant="ghost" className="mb-6 gap-2" data-testid="button-back">
          <ArrowLeft className="h-4 w-4" />
          Back to Jobs
        </Button>
      </Link>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                {isRemote && (
                  <Badge
                    variant="secondary"
                    className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                  >
                    Remote
                  </Badge>
                )}
                {job.contract_type && (
                  <Badge variant="outline" className="capitalize">
                    {job.contract_type.replace("_", " ")}
                  </Badge>
                )}
                {job.contract_time && (
                  <Badge variant="outline" className="capitalize">
                    {job.contract_time.replace("_", " ")}
                  </Badge>
                )}
                {job.category && (
                  <Badge variant="outline" className="text-muted-foreground">
                    {job.category.label}
                  </Badge>
                )}
              </div>

              <h1 className="text-2xl font-bold md:text-3xl" data-testid="text-job-title">
                {job.title}
              </h1>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Building2 className="h-4 w-4" />
                  <span className="font-medium text-foreground" data-testid="text-company">
                    {job.company.display_name}
                  </span>
                </span>
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>{job.location.display_name}</span>
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>Posted {formatDate(job.created)}</span>
                </span>
                {salary && (
                  <span className="flex items-center gap-2 font-medium text-foreground">
                    <DollarSign className="h-4 w-4" />
                    <span data-testid="text-salary">{salary}</span>
                  </span>
                )}
              </div>
            </CardHeader>

            <CardContent>
              <div className="prose prose-slate dark:prose-invert max-w-none">
                <h3 className="text-lg font-semibold">Job Description</h3>
                <div
                  className="mt-4 text-muted-foreground"
                  dangerouslySetInnerHTML={{ __html: job.description }}
                  data-testid="text-description"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardContent className="space-y-4 p-6">
              <a
                href={job.redirect_url}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Button className="w-full gap-2" size="lg" data-testid="button-apply">
                  Apply Now
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </a>

              <Button
                variant="outline"
                className="w-full gap-2"
                onClick={handleShare}
                data-testid="button-share"
              >
                <Share2 className="h-4 w-4" />
                Share Job
              </Button>

              <div className="border-t pt-4">
                <h4 className="mb-3 text-sm font-semibold">Quick Info</h4>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4" />
                    <span>{job.contract_type || "Not specified"}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>{job.contract_time || "Not specified"}</span>
                  </li>
                  {salary && (
                    <li className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4" />
                      <span>{salary}</span>
                    </li>
                  )}
                  <li className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{job.location.display_name}</span>
                  </li>
                </ul>
              </div>

              {job.category && (
                <div className="border-t pt-4">
                  <h4 className="mb-2 text-sm font-semibold">Category</h4>
                  <Badge variant="secondary">{job.category.label}</Badge>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
