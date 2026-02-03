import type { Express } from "express";
import { createServer, type Server } from "http";
import { jobSearchSchema } from "@shared/schema";

const ADZUNA_APP_ID = process.env.ADZUNA_APP_ID;
const ADZUNA_APP_KEY = process.env.ADZUNA_APP_KEY;
const ADZUNA_BASE_URL = "http://api.adzuna.com/v1/api";

interface AdzunaJob {
  id: string;
  title: string;
  company: { display_name: string };
  location: { display_name: string; area?: string[] };
  description: string;
  redirect_url: string;
  created: string;
  salary_min?: number | null;
  salary_max?: number | null;
  salary_is_predicted?: string;
  contract_type?: string | null;
  contract_time?: string | null;
  category?: { label: string; tag: string };
}

interface AdzunaSearchResponse {
  results: AdzunaJob[];
  count: number;
  mean?: number;
  __class__?: string;
}

interface AdzunaCategory {
  tag: string;
  label: string;
}

const jobCache = new Map<string, AdzunaJob>();

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/jobs", async (req, res) => {
    try {
      const validation = jobSearchSchema.safeParse({
        what: req.query.what || undefined,
        where: req.query.where || undefined,
        page: req.query.page ? parseInt(req.query.page as string) : 1,
        results_per_page: req.query.results_per_page
          ? parseInt(req.query.results_per_page as string)
          : 20,
      });

      if (!validation.success) {
        return res.status(400).json({ error: "Invalid search parameters" });
      }

      const { what, where, page, results_per_page } = validation.data;

      const params = new URLSearchParams({
        app_id: ADZUNA_APP_ID || "",
        app_key: ADZUNA_APP_KEY || "",
        results_per_page: results_per_page.toString(),
        "content-type": "application/json",
      });

      if (what) {
        params.set("what", what);
      }
      if (where) {
        params.set("where", where);
      } else {
        params.set("what_or", "remote");
      }

      const url = `${ADZUNA_BASE_URL}/jobs/us/search/${page}?${params}`;

      const response = await fetch(url);

      if (!response.ok) {
        console.error("Adzuna API error:", response.status, response.statusText);
        return res.status(500).json({ error: "Failed to fetch jobs from Adzuna" });
      }

      const data: AdzunaSearchResponse = await response.json();

      data.results.forEach((job) => {
        jobCache.set(job.id, job);
      });

      res.json({
        results: data.results,
        count: data.count,
        mean: data.mean,
      });
    } catch (error) {
      console.error("Error fetching jobs:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/jobs/:id", async (req, res) => {
    try {
      const { id } = req.params;

      const cachedJob = jobCache.get(id);
      if (cachedJob) {
        return res.json(cachedJob);
      }

      const searchUrl = `${ADZUNA_BASE_URL}/jobs/us/search/1?app_id=${ADZUNA_APP_ID}&app_key=${ADZUNA_APP_KEY}&what=${id}&results_per_page=50&content-type=application/json`;
      
      const searchResponse = await fetch(searchUrl);
      
      if (searchResponse.ok) {
        const searchData: AdzunaSearchResponse = await searchResponse.json();
        const foundJob = searchData.results.find((job) => job.id === id);
        
        if (foundJob) {
          jobCache.set(foundJob.id, foundJob);
          return res.json(foundJob);
        }
        
        searchData.results.forEach((job) => {
          jobCache.set(job.id, job);
        });
      }

      return res.status(404).json({ error: "Job not found" });
    } catch (error) {
      console.error("Error fetching job:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/categories", async (req, res) => {
    try {
      const url = `${ADZUNA_BASE_URL}/jobs/us/categories?app_id=${ADZUNA_APP_ID}&app_key=${ADZUNA_APP_KEY}`;

      const response = await fetch(url);

      if (!response.ok) {
        console.error("Adzuna categories API error:", response.status);
        return res.status(500).json({ error: "Failed to fetch categories" });
      }

      const data: { results: AdzunaCategory[] } = await response.json();

      res.json(data.results);
    } catch (error) {
      console.error("Error fetching categories:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  return httpServer;
}
