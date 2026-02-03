import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Building2, MapPin, Clock, DollarSign, ExternalLink } from "lucide-react";
import type { Job } from "@shared/schema";

interface JobCardProps {
  job: Job;
}

function formatSalary(min?: number | null, max?: number | null): string | null {
  if (!min && !max) return null;
  
  const formatNum = (n: number) => {
    if (n >= 1000) {
      return `$${(n / 1000).toFixed(0)}k`;
    }
    return `$${n.toLocaleString()}`;
  };

  if (min && max) {
    return `${formatNum(min)} - ${formatNum(max)}`;
  }
  if (min) return `From ${formatNum(min)}`;
  if (max) return `Up to ${formatNum(max)}`;
  return null;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  return `${Math.floor(diffDays / 30)} months ago`;
}

export function JobCard({ job }: JobCardProps) {
  const salary = formatSalary(job.salary_min, job.salary_max);
  const isRemote = job.location.display_name.toLowerCase().includes("remote") ||
    job.title.toLowerCase().includes("remote");

  return (
    <Card className="group transition-all duration-200 hover:border-primary/50 hover-elevate" data-testid={`card-job-${job.id}`}>
      <CardContent className="p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              {isRemote && (
                <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                  Remote
                </Badge>
              )}
              {job.contract_type && (
                <Badge variant="outline" className="capitalize">
                  {job.contract_type.replace("_", " ")}
                </Badge>
              )}
              {job.category && (
                <Badge variant="outline" className="text-muted-foreground">
                  {job.category.label}
                </Badge>
              )}
            </div>

            <Link href={`/job/${job.id}`}>
              <h3 className="text-lg font-semibold leading-tight transition-colors group-hover:text-primary cursor-pointer" data-testid={`text-job-title-${job.id}`}>
                {job.title}
              </h3>
            </Link>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Building2 className="h-4 w-4" />
                <span data-testid={`text-company-${job.id}`}>{job.company.display_name}</span>
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                <span>{job.location.display_name}</span>
              </span>
              {salary && (
                <span className="flex items-center gap-1 font-medium text-foreground">
                  <DollarSign className="h-4 w-4" />
                  <span data-testid={`text-salary-${job.id}`}>{salary}</span>
                </span>
              )}
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{formatDate(job.created)}</span>
              </span>
            </div>

            <p className="line-clamp-2 text-sm text-muted-foreground">
              {job.description.replace(/<[^>]*>/g, "").slice(0, 200)}...
            </p>
          </div>

          <div className="flex gap-2 sm:flex-col sm:items-end">
            <Link href={`/job/${job.id}`}>
              <Button variant="outline" size="sm" data-testid={`button-view-job-${job.id}`}>
                View Details
              </Button>
            </Link>
            <a href={job.redirect_url} target="_blank" rel="noopener noreferrer">
              <Button size="sm" className="gap-1" data-testid={`button-apply-${job.id}`}>
                Apply
                <ExternalLink className="h-3 w-3" />
              </Button>
            </a>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
