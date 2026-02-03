import { Helmet } from "react-helmet-async";
import { Card, CardContent } from "@/components/ui/card";
import { FileText, Mail, MapPin, Building2 } from "lucide-react";

export default function TermsOfService() {
  return (
    <>
      <Helmet>
        <title>Terms of Service - CareerNest.cloud | Terms & Conditions</title>
        <meta name="description" content="CareerNest.cloud Terms of Service. Read the terms and conditions for using our remote job board platform, operated by Trend Nova World Limited, a UK registered company." />
        <meta name="keywords" content="terms of service, terms and conditions, user agreement, CareerNest, Trend Nova World" />
        <link rel="canonical" href="https://careernest.cloud/terms-of-service" />
        <meta property="og:title" content="Terms of Service - CareerNest.cloud" />
        <meta property="og:description" content="Read our terms and conditions for using CareerNest.cloud." />
        <meta property="og:url" content="https://careernest.cloud/terms-of-service" />
      </Helmet>

      <main className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <FileText className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold" data-testid="text-terms-heading">
              Terms of Service
            </h1>
            <p className="mt-2 text-muted-foreground" data-testid="text-terms-updated">
              Last updated: February 2026
            </p>
          </div>

          <Card>
            <CardContent className="prose prose-slate dark:prose-invert max-w-none p-8">
              <section className="mb-8">
                <h2 className="text-xl font-semibold" data-testid="section-agreement">1. Agreement to Terms</h2>
                <p className="text-muted-foreground">
                  By accessing or using CareerNest.cloud ("the Service"), operated by Trend Nova World Limited (Company No. 16709289), a company registered in England and Wales, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, you may not access the Service.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold" data-testid="section-company">2. Company Information</h2>
                <div className="rounded-lg bg-muted/50 p-4 text-muted-foreground" data-testid="company-details-box">
                  <div className="flex items-start gap-3">
                    <Building2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground" data-testid="text-company-name">Trend Nova World Limited</p>
                      <p data-testid="text-company-reg">Company Registration No: 16709289</p>
                      <p data-testid="text-company-jurisdiction">Registered in England and Wales</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 mt-3">
                    <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <p data-testid="text-company-address">27 Old Gloucester Street, London, WC1N 3AX, United Kingdom</p>
                  </div>
                  <div className="flex items-start gap-3 mt-3">
                    <Mail className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <a href="mailto:info@careernest.cloud" className="text-primary hover:underline" data-testid="link-email">info@careernest.cloud</a>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">3. Description of Service</h2>
                <p className="text-muted-foreground">
                  CareerNest.cloud is an online job board platform that connects job seekers with remote employment opportunities worldwide. We aggregate job listings from various sources and provide tools to help users find suitable employment.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">4. User Accounts</h2>
                <ul className="list-disc pl-6 text-muted-foreground">
                  <li>You must provide accurate and complete information when creating an account</li>
                  <li>You are responsible for maintaining the confidentiality of your account credentials</li>
                  <li>You must notify us immediately of any unauthorised access to your account</li>
                  <li>You may not use another person's account without permission</li>
                  <li>We reserve the right to terminate accounts that violate these terms</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">5. Acceptable Use</h2>
                <p className="text-muted-foreground">You agree not to:</p>
                <ul className="list-disc pl-6 text-muted-foreground">
                  <li>Use the Service for any illegal purpose or in violation of UK law</li>
                  <li>Submit false, misleading, or fraudulent information</li>
                  <li>Impersonate any person or entity</li>
                  <li>Interfere with or disrupt the Service or servers</li>
                  <li>Attempt to gain unauthorised access to any part of the Service</li>
                  <li>Use automated systems to scrape or collect data</li>
                  <li>Post or transmit any harmful or malicious content</li>
                  <li>Violate any applicable laws or regulations</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">6. Job Listings</h2>
                <p className="text-muted-foreground">
                  Job listings displayed on CareerNest.cloud are aggregated from third-party sources. We do not guarantee the accuracy, completeness, or availability of any job listing. We are not responsible for the hiring decisions or employment practices of any employer.
                </p>
                <p className="text-muted-foreground mt-4">
                  Users should verify job details directly with employers before applying or accepting any position.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">7. Intellectual Property</h2>
                <p className="text-muted-foreground">
                  The Service and its original content, features, and functionality are owned by Trend Nova World Limited and are protected by international copyright, trademark, and other intellectual property laws.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">8. User Content</h2>
                <p className="text-muted-foreground">
                  By submitting content to our Service (including CVs, profiles, or other information), you grant us a non-exclusive, worldwide, royalty-free licence to use, display, and distribute such content for the purpose of providing and improving our Service.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">9. Third-Party Links</h2>
                <p className="text-muted-foreground">
                  Our Service may contain links to third-party websites or services. We are not responsible for the content, privacy policies, or practices of third-party sites. You access third-party links at your own risk.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">10. Disclaimer of Warranties</h2>
                <p className="text-muted-foreground">
                  The Service is provided "as is" and "as available" without warranties of any kind, either express or implied. We do not warrant that the Service will be uninterrupted, error-free, or completely secure.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">11. Limitation of Liability</h2>
                <p className="text-muted-foreground">
                  To the maximum extent permitted by English law, Trend Nova World Limited shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the Service.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">12. Indemnification</h2>
                <p className="text-muted-foreground">
                  You agree to indemnify and hold harmless Trend Nova World Limited and its officers, directors, employees, and agents from any claims, damages, or expenses arising from your use of the Service or violation of these Terms.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold" data-testid="section-governing-law">13. Governing Law</h2>
                <p className="text-muted-foreground">
                  These Terms shall be governed by and construed in accordance with the laws of England and Wales. Any disputes arising under these Terms shall be subject to the exclusive jurisdiction of the courts of England and Wales.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">14. Changes to Terms</h2>
                <p className="text-muted-foreground">
                  We reserve the right to modify these Terms at any time. We will notify users of significant changes by posting a notice on our Service. Continued use of the Service after changes constitutes acceptance of the new Terms.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold" data-testid="section-contact">15. Contact Us</h2>
                <p className="text-muted-foreground">
                  If you have questions about these Terms, please contact us:
                </p>
                <div className="mt-4 rounded-lg bg-muted/50 p-4 text-muted-foreground" data-testid="contact-box">
                  <p><strong>Trend Nova World Limited</strong></p>
                  <p>27 Old Gloucester Street, London, WC1N 3AX, United Kingdom</p>
                  <p>Email: <a href="mailto:info@careernest.cloud" className="text-primary hover:underline" data-testid="link-contact-email">info@careernest.cloud</a></p>
                </div>
              </section>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}
