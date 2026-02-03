import { z } from "zod";

export const jobSearchSchema = z.object({
  what: z.string().optional(),
  where: z.string().optional(),
  page: z.number().min(1).default(1),
  results_per_page: z.number().min(1).max(50).default(20),
});

export type JobSearchParams = z.infer<typeof jobSearchSchema>;

export const jobSchema = z.object({
  id: z.string(),
  title: z.string(),
  company: z.object({
    display_name: z.string(),
  }),
  location: z.object({
    display_name: z.string(),
    area: z.array(z.string()).optional(),
  }),
  description: z.string(),
  redirect_url: z.string(),
  created: z.string(),
  salary_min: z.number().optional().nullable(),
  salary_max: z.number().optional().nullable(),
  salary_is_predicted: z.string().optional(),
  contract_type: z.string().optional().nullable(),
  contract_time: z.string().optional().nullable(),
  category: z.object({
    label: z.string(),
    tag: z.string(),
  }).optional(),
});

export type Job = z.infer<typeof jobSchema>;

export const jobSearchResponseSchema = z.object({
  results: z.array(jobSchema),
  count: z.number(),
  mean: z.number().optional(),
  __class__: z.string().optional(),
});

export type JobSearchResponse = z.infer<typeof jobSearchResponseSchema>;

export const jobCategoriesSchema = z.array(z.object({
  tag: z.string(),
  label: z.string(),
}));

export type JobCategory = {
  tag: string;
  label: string;
};

export const createCheckoutSessionSchema = z.object({
  jobTitle: z.string().min(3, "Job title must be at least 3 characters").max(100, "Job title must be less than 100 characters"),
  companyName: z.string().min(2, "Company name must be at least 2 characters").max(100, "Company name must be less than 100 characters"),
  email: z.string().email("Please enter a valid email address"),
});

export type CreateCheckoutSessionInput = z.infer<typeof createCheckoutSessionSchema>;
