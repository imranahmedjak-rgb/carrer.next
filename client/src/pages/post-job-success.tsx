import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useSearch } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Briefcase, ArrowRight, Mail, XCircle, Loader2 } from "lucide-react";

type VerificationStatus = "loading" | "success" | "error" | "pending";

export default function PostJobSuccess() {
  const searchString = useSearch();
  const [status, setStatus] = useState<VerificationStatus>("loading");
  const [jobInfo, setJobInfo] = useState<{ jobTitle?: string; companyName?: string } | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(searchString);
    const sessionId = params.get("session_id");
    
    if (!sessionId) {
      setStatus("error");
      return;
    }

    fetch(`/api/verify-payment/${sessionId}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setStatus("success");
          setJobInfo(data.metadata);
        } else {
          setStatus("pending");
        }
      })
      .catch(err => {
        console.error("Error verifying payment:", err);
        setStatus("error");
      });
  }, [searchString]);

  if (status === "loading") {
    return (
      <>
        <Helmet>
          <title>Verifying Payment - CareerNest.cloud</title>
          <meta name="robots" content="noindex, nofollow" />
        </Helmet>
        <main className="container mx-auto px-4 py-12">
          <div className="mx-auto max-w-lg text-center">
            <Card>
              <CardContent className="pt-8 pb-8">
                <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                  <Loader2 className="h-10 w-10 text-primary animate-spin" />
                </div>
                <h1 className="mb-4 text-3xl font-bold" data-testid="text-loading-heading">
                  Verifying Payment...
                </h1>
                <p className="text-muted-foreground" data-testid="text-loading-message">
                  Please wait while we confirm your payment.
                </p>
              </CardContent>
            </Card>
          </div>
        </main>
      </>
    );
  }

  if (status === "error") {
    return (
      <>
        <Helmet>
          <title>Payment Error - CareerNest.cloud</title>
          <meta name="robots" content="noindex, nofollow" />
        </Helmet>
        <main className="container mx-auto px-4 py-12">
          <div className="mx-auto max-w-lg text-center">
            <Card>
              <CardContent className="pt-8 pb-8">
                <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30">
                  <XCircle className="h-10 w-10 text-red-600 dark:text-red-400" />
                </div>
                <h1 className="mb-4 text-3xl font-bold" data-testid="text-error-heading">
                  Payment Verification Failed
                </h1>
                <p className="mb-6 text-muted-foreground" data-testid="text-error-message">
                  We couldn't verify your payment. This may be due to an invalid session or a network error.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Link href="/post-job" className="flex-1">
                    <Button className="w-full" data-testid="button-try-again">
                      Try Again
                    </Button>
                  </Link>
                  <Link href="/" className="flex-1">
                    <Button variant="outline" className="w-full" data-testid="button-go-home">
                      Go Home
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
            <p className="mt-6 text-sm text-muted-foreground">
              If you believe this is an error, please contact us at{" "}
              <a href="mailto:info@careernest.cloud" className="text-primary hover:underline">
                info@careernest.cloud
              </a>
            </p>
          </div>
        </main>
      </>
    );
  }

  if (status === "pending") {
    return (
      <>
        <Helmet>
          <title>Payment Pending - CareerNest.cloud</title>
          <meta name="robots" content="noindex, nofollow" />
        </Helmet>
        <main className="container mx-auto px-4 py-12">
          <div className="mx-auto max-w-lg text-center">
            <Card>
              <CardContent className="pt-8 pb-8">
                <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-yellow-100 dark:bg-yellow-900/30">
                  <Loader2 className="h-10 w-10 text-yellow-600 dark:text-yellow-400" />
                </div>
                <h1 className="mb-4 text-3xl font-bold" data-testid="text-pending-heading">
                  Payment Pending
                </h1>
                <p className="mb-6 text-muted-foreground" data-testid="text-pending-message">
                  Your payment is still being processed. Please wait a moment and refresh this page.
                </p>
                <Button onClick={() => window.location.reload()} data-testid="button-refresh">
                  Refresh Page
                </Button>
              </CardContent>
            </Card>
            <p className="mt-6 text-sm text-muted-foreground">
              Questions? Contact us at{" "}
              <a href="mailto:info@careernest.cloud" className="text-primary hover:underline">
                info@careernest.cloud
              </a>
            </p>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Payment Successful - CareerNest.cloud</title>
        <meta name="description" content="Your job posting payment was successful. Your job will be live on CareerNest.cloud soon." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <main className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-lg text-center">
          <Card>
            <CardContent className="pt-8 pb-8">
              <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                <CheckCircle className="h-10 w-10 text-green-600 dark:text-green-400" />
              </div>
              
              <h1 className="mb-4 text-3xl font-bold" data-testid="text-success-heading">
                Payment Successful!
              </h1>
              
              <p className="mb-6 text-muted-foreground" data-testid="text-success-message">
                Thank you for your payment. Your job posting has been received and will be reviewed shortly.
              </p>

              {jobInfo && (
                <div className="mb-6 rounded-lg bg-muted/50 p-4 text-left">
                  <h3 className="mb-2 font-semibold flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-primary" />
                    Job Details
                  </h3>
                  {jobInfo.jobTitle && (
                    <p className="text-sm text-muted-foreground">
                      <strong>Position:</strong> {jobInfo.jobTitle}
                    </p>
                  )}
                  {jobInfo.companyName && (
                    <p className="text-sm text-muted-foreground">
                      <strong>Company:</strong> {jobInfo.companyName}
                    </p>
                  )}
                </div>
              )}

              <div className="space-y-4">
                <div className="flex items-start gap-3 rounded-lg bg-primary/5 p-4 text-left">
                  <Mail className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                  <div>
                    <h3 className="font-medium">What's Next?</h3>
                    <p className="text-sm text-muted-foreground">
                      You'll receive a confirmation email shortly. Our team will review your job posting and it will go live within 24 hours.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <Link href="/post-job" className="flex-1">
                    <Button variant="outline" className="w-full" data-testid="button-post-another">
                      Post Another Job
                    </Button>
                  </Link>
                  <Link href="/" className="flex-1">
                    <Button className="w-full" data-testid="button-browse-jobs">
                      Browse Jobs
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>

          <p className="mt-6 text-sm text-muted-foreground">
            Questions? Contact us at{" "}
            <a href="mailto:info@careernest.cloud" className="text-primary hover:underline">
              info@careernest.cloud
            </a>
          </p>
        </div>
      </main>
    </>
  );
}
