import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { 
  Briefcase, 
  Building2, 
  MapPin, 
  Mail, 
  DollarSign,
  CheckCircle,
  CreditCard,
  Shield,
  Globe,
  Clock
} from "lucide-react";

const postJobSchema = z.object({
  jobTitle: z.string().min(3, "Job title must be at least 3 characters").max(100, "Job title must be less than 100 characters"),
  companyName: z.string().min(2, "Company name must be at least 2 characters").max(100, "Company name must be less than 100 characters"),
  location: z.string().max(100, "Location must be less than 100 characters").optional(),
  email: z.string().email("Please enter a valid email address"),
  salary: z.string().max(50, "Salary must be less than 50 characters").optional(),
  description: z.string().max(5000, "Description must be less than 5000 characters").optional(),
});

type PostJobFormData = z.infer<typeof postJobSchema>;

export default function PostJob() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<PostJobFormData>({
    resolver: zodResolver(postJobSchema),
    defaultValues: {
      jobTitle: "",
      companyName: "",
      location: "",
      email: "",
      salary: "",
      description: "",
    },
  });

  const onSubmit = async (data: PostJobFormData) => {
    setIsLoading(true);

    try {
      const response = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          jobTitle: data.jobTitle,
          companyName: data.companyName,
          email: data.email,
        }),
      });

      const result = await response.json();

      if (result.url) {
        window.location.href = result.url;
      } else {
        throw new Error(result.error || "Failed to create checkout session");
      }
    } catch (error) {
      console.error("Error:", error);
      toast({
        title: "Error",
        description: "Failed to process payment. Please try again.",
        variant: "destructive",
      });
      setIsLoading(false);
    }
  };

  const benefits = [
    { icon: Globe, text: "Reach thousands of remote job seekers worldwide" },
    { icon: Clock, text: "Job listing active for 30 days" },
    { icon: CheckCircle, text: "Featured in job search results" },
    { icon: Shield, text: "Secure payment via Stripe" },
  ];

  return (
    <>
      <Helmet>
        <title>Post a Job - CareerNest.cloud | Hire Remote Talent</title>
        <meta name="description" content="Post your remote job opening on CareerNest.cloud for just $5. Reach thousands of qualified remote workers worldwide. Quick and easy job posting process." />
        <meta name="keywords" content="post job, hire remote workers, remote job posting, CareerNest, job board" />
        <link rel="canonical" href="https://careernest.cloud/post-job" />
        <meta property="og:title" content="Post a Job - CareerNest.cloud" />
        <meta property="og:description" content="Post your remote job opening for just $5." />
        <meta property="og:url" content="https://careernest.cloud/post-job" />
      </Helmet>

      <main className="container mx-auto px-4 py-12">
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Briefcase className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold" data-testid="text-post-job-heading">
            Post a Job
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground" data-testid="text-post-job-subtitle">
            Reach thousands of qualified remote workers worldwide. Simple, fast, and affordable.
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Job Details</CardTitle>
                  <CardDescription>Fill in the details about your job opening</CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <FormField
                          control={form.control}
                          name="jobTitle"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Job Title *</FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <Briefcase className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                  <Input
                                    placeholder="e.g. Senior Software Engineer"
                                    className="pl-10"
                                    data-testid="input-job-title"
                                    {...field}
                                  />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="companyName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Company Name *</FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <Building2 className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                  <Input
                                    placeholder="e.g. Tech Corp"
                                    className="pl-10"
                                    data-testid="input-company-name"
                                    {...field}
                                  />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <FormField
                          control={form.control}
                          name="location"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Location</FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                  <Input
                                    placeholder="e.g. Remote, Worldwide"
                                    className="pl-10"
                                    data-testid="input-location"
                                    {...field}
                                  />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Contact Email *</FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                  <Input
                                    type="email"
                                    placeholder="hiring@company.com"
                                    className="pl-10"
                                    data-testid="input-email"
                                    {...field}
                                  />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="salary"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Salary Range (Optional)</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input
                                  placeholder="e.g. $80,000 - $120,000/year"
                                  className="pl-10"
                                  data-testid="input-salary"
                                  {...field}
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Job Description (Optional)</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Describe the role, responsibilities, and requirements..."
                                rows={5}
                                data-testid="textarea-description"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button 
                        type="submit" 
                        size="lg" 
                        className="w-full"
                        disabled={isLoading}
                        data-testid="button-submit-job"
                      >
                        {isLoading ? (
                          "Processing..."
                        ) : (
                          <>
                            <CreditCard className="mr-2 h-5 w-5" />
                            Pay $5 & Post Job
                          </>
                        )}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="bg-primary/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-primary" />
                    Only $5 USD
                  </CardTitle>
                  <CardDescription>One-time payment, no subscriptions</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <benefit.icon className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                        <span>{benefit.text}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-green-500" />
                    Secure Payment
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Your payment is securely processed by Stripe. We never store your card details.
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="rounded bg-muted px-2 py-1">Visa</span>
                    <span className="rounded bg-muted px-2 py-1">Mastercard</span>
                    <span className="rounded bg-muted px-2 py-1">Amex</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
