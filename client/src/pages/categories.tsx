import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Code,
  Palette,
  TrendingUp,
  Users,
  HeartPulse,
  GraduationCap,
  Briefcase,
  Building,
  Wrench,
  LineChart,
  Headphones,
  Shield,
  AlertCircle,
  ArrowRight,
} from "lucide-react";
import type { JobCategory } from "@shared/schema";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "it-jobs": Code,
  "creative-design-jobs": Palette,
  "marketing-jobs": TrendingUp,
  "hr-jobs": Users,
  "healthcare-nursing-jobs": HeartPulse,
  "teaching-jobs": GraduationCap,
  "admin-jobs": Briefcase,
  "accounting-finance-jobs": Building,
  "engineering-jobs": Wrench,
  "sales-jobs": LineChart,
  "customer-services-jobs": Headphones,
  "legal-jobs": Shield,
};

export default function Categories() {
  const { data: categories, isLoading, isError } = useQuery<JobCategory[]>({
    queryKey: ["/api/categories"],
  });

  const getIcon = (tag: string) => {
    const IconComponent = categoryIcons[tag] || Briefcase;
    return IconComponent;
  };

  return (
    <main className="container mx-auto px-4 py-12">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold md:text-4xl" data-testid="text-categories-heading">
          Browse by Category
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Explore remote opportunities across various industries and roles
        </p>
      </div>

      {isError && (
        <Alert variant="destructive" className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Failed to load categories. Please try again later.
          </AlertDescription>
        </Alert>
      )}

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 12 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="flex items-center gap-4 p-6">
                <Skeleton className="h-12 w-12 rounded-lg" />
                <div className="flex-1">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="mt-2 h-4 w-1/2" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : categories && categories.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const IconComponent = getIcon(category.tag);
            return (
              <Link key={category.tag} href={`/?category=${category.tag}`}>
                <Card
                  className="group cursor-pointer transition-all hover:border-primary/50 hover-elevate"
                  data-testid={`card-category-${category.tag}`}
                >
                  <CardContent className="flex items-center gap-4 p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold transition-colors group-hover:text-primary">
                        {category.label}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        View open positions
                      </p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="mb-4 rounded-full bg-muted p-4">
            <Briefcase className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold">No categories available</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Check back later for job categories
          </p>
        </div>
      )}
    </main>
  );
}
