import { Search, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface HeroProps {
  onSearch: (what: string, where: string) => void;
  initialWhat?: string;
  initialWhere?: string;
}

export function Hero({ onSearch, initialWhat = "", initialWhere = "" }: HeroProps) {
  const [what, setWhat] = useState(initialWhat);
  const [where, setWhere] = useState(initialWhere);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(what, where);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-20 md:py-32">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
      
      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
            Your Global Remote Career{" "}
            <span className="text-primary">Starts Here</span>
          </h1>
          <p className="mb-10 text-lg text-slate-300 md:text-xl">
            Discover thousands of remote opportunities from companies worldwide.
            Find your perfect role and work from anywhere.
          </p>

          <form onSubmit={handleSubmit} className="mx-auto max-w-2xl">
            <div className="flex flex-col gap-3 rounded-xl bg-white/10 p-3 backdrop-blur-sm md:flex-row md:p-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <Input
                  type="text"
                  placeholder="Job title, keywords, or company"
                  value={what}
                  onChange={(e) => setWhat(e.target.value)}
                  className="h-12 border-0 bg-white pl-10 text-slate-900 placeholder:text-slate-500 focus-visible:ring-2 focus-visible:ring-primary"
                  data-testid="input-job-search"
                />
              </div>
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <Input
                  type="text"
                  placeholder="Location (e.g., Remote, London)"
                  value={where}
                  onChange={(e) => setWhere(e.target.value)}
                  className="h-12 border-0 bg-white pl-10 text-slate-900 placeholder:text-slate-500 focus-visible:ring-2 focus-visible:ring-primary"
                  data-testid="input-location-search"
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="h-12 px-8 font-semibold"
                data-testid="button-search-jobs"
              >
                Search Jobs
              </Button>
            </div>
          </form>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-slate-400">
            <span>Popular:</span>
            <button
              type="button"
              onClick={() => onSearch("software engineer", "remote")}
              className="rounded-full border border-slate-600 px-3 py-1 transition-colors hover:border-primary hover:text-primary"
              data-testid="button-popular-software"
            >
              Software Engineer
            </button>
            <button
              type="button"
              onClick={() => onSearch("product manager", "remote")}
              className="rounded-full border border-slate-600 px-3 py-1 transition-colors hover:border-primary hover:text-primary"
              data-testid="button-popular-product"
            >
              Product Manager
            </button>
            <button
              type="button"
              onClick={() => onSearch("designer", "remote")}
              className="rounded-full border border-slate-600 px-3 py-1 transition-colors hover:border-primary hover:text-primary"
              data-testid="button-popular-designer"
            >
              Designer
            </button>
            <button
              type="button"
              onClick={() => onSearch("data analyst", "remote")}
              className="rounded-full border border-slate-600 px-3 py-1 transition-colors hover:border-primary hover:text-primary"
              data-testid="button-popular-data"
            >
              Data Analyst
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
