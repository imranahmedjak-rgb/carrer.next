import "dotenv/config";
import type { Express } from "express";
import { createServer, type Server } from "http";
import { jobSearchSchema, createCheckoutSessionSchema } from "@shared/schema";
import { getUncachableStripeClient, getStripePublishableKey } from "./stripeClient";

const ADZUNA_BASE_URL = "https://api.adzuna.com/v1/api";

// Function to get env vars at runtime (after dotenv loads)
function getAdzunaCredentials() {
  const appId = process.env.ADZUNA_APP_ID;
  const appKey = process.env.ADZUNA_APP_KEY;
  return { appId, appKey };
}

// Log environment status on startup
console.log("Adzuna API Config:", {
  APP_ID_SET: !!process.env.ADZUNA_APP_ID,
  APP_KEY_SET: !!process.env.ADZUNA_APP_KEY,
  APP_ID_LENGTH: process.env.ADZUNA_APP_ID?.length || 0,
  APP_KEY_LENGTH: process.env.ADZUNA_APP_KEY?.length || 0,
});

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
  // Stripe publishable key endpoint
  app.get("/api/stripe/config", async (req, res) => {
    try {
      const publishableKey = await getStripePublishableKey();
      res.json({ publishableKey });
    } catch (error) {
      console.error("Error getting Stripe config:", error);
      res.status(500).json({ error: "Failed to get Stripe configuration" });
    }
  });

  // Create checkout session for job posting ($5 USD)
  app.post("/api/create-checkout-session", async (req, res) => {
    try {
      const validation = createCheckoutSessionSchema.safeParse(req.body);

      if (!validation.success) {
        return res.status(400).json({ 
          error: "Invalid input",
          details: validation.error.errors.map(e => e.message).join(", ")
        });
      }

      const { jobTitle, companyName, email } = validation.data;

      const stripe = await getUncachableStripeClient();
      const baseUrl = `https://${process.env.REPLIT_DOMAINS?.split(',')[0]}`;

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [
          {
            price_data: {
              currency: 'usd',
              product_data: {
                name: 'Job Posting on CareerNest.cloud',
                description: `Post "${jobTitle}" at ${companyName}`,
              },
              unit_amount: 500, // $5.00 in cents
            },
            quantity: 1,
          },
        ],
        mode: 'payment',
        success_url: `${baseUrl}/post-job/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${baseUrl}/post-job`,
        customer_email: email,
        metadata: {
          jobTitle,
          companyName,
          email,
        },
      });

      res.json({ url: session.url });
    } catch (error) {
      console.error("Error creating checkout session:", error);
      res.status(500).json({ error: "Failed to create checkout session" });
    }
  });

  // Verify payment success
  app.get("/api/verify-payment/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const stripe = await getUncachableStripeClient();
      
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      
      if (session.payment_status === 'paid') {
        res.json({ 
          success: true,
          metadata: session.metadata 
        });
      } else {
        res.json({ success: false });
      }
    } catch (error) {
      console.error("Error verifying payment:", error);
      res.status(500).json({ error: "Failed to verify payment" });
    }
  });

  // Adzuna job search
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
      const { appId, appKey } = getAdzunaCredentials();

      const params = new URLSearchParams({
        app_id: appId || "",
        app_key: appKey || "",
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
        const errorText = await response.text();
        console.error("Adzuna API error:", response.status, response.statusText, errorText);
        console.error("Request URL:", url);
        console.error("ENV Check - APP_ID:", !!appId, "APP_KEY:", !!appKey);
        return res.status(500).json({ 
          error: "Failed to fetch jobs from Adzuna",
          details: `Status: ${response.status}, Keys loaded: ${!!appId && !!appKey}`
        });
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

      const { appId, appKey } = getAdzunaCredentials();
      const searchUrl = `${ADZUNA_BASE_URL}/jobs/us/search/1?app_id=${appId}&app_key=${appKey}&what=${id}&results_per_page=50&content-type=application/json`;
      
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
      const { appId, appKey } = getAdzunaCredentials();
      const url = `${ADZUNA_BASE_URL}/jobs/us/categories?app_id=${appId}&app_key=${appKey}`;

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
