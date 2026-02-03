import { Card, CardContent } from "@/components/ui/card";
import { FileText } from "lucide-react";

export default function TermsOfService() {
  return (
    <main className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <FileText className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold" data-testid="text-terms-heading">
            Terms of Service
          </h1>
          <p className="mt-2 text-muted-foreground">
            Last updated: February 2026
          </p>
        </div>

        <Card>
          <CardContent className="prose prose-slate dark:prose-invert max-w-none p-8">
            <section className="mb-8">
              <h2 className="text-xl font-semibold">1. Agreement to Terms</h2>
              <p className="text-muted-foreground">
                By accessing or using CareerNest.cloud ("the Service"), operated by Trend Nova World Private Limited, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, you may not access the Service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">2. Description of Service</h2>
              <p className="text-muted-foreground">
                CareerNest.cloud is an online job board platform that connects job seekers with remote employment opportunities. We aggregate job listings from various sources and provide tools to help users find suitable employment.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">3. User Accounts</h2>
              <ul className="list-disc pl-6 text-muted-foreground">
                <li>You must provide accurate and complete information when creating an account</li>
                <li>You are responsible for maintaining the confidentiality of your account credentials</li>
                <li>You must notify us immediately of any unauthorized access to your account</li>
                <li>You may not use another person's account without permission</li>
                <li>We reserve the right to terminate accounts that violate these terms</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">4. Acceptable Use</h2>
              <p className="text-muted-foreground">You agree not to:</p>
              <ul className="list-disc pl-6 text-muted-foreground">
                <li>Use the Service for any illegal purpose</li>
                <li>Submit false, misleading, or fraudulent information</li>
                <li>Impersonate any person or entity</li>
                <li>Interfere with or disrupt the Service or servers</li>
                <li>Attempt to gain unauthorized access to any part of the Service</li>
                <li>Use automated systems to scrape or collect data</li>
                <li>Post or transmit any harmful or malicious content</li>
                <li>Violate any applicable laws or regulations</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">5. Job Listings</h2>
              <p className="text-muted-foreground">
                Job listings displayed on CareerNest.cloud are aggregated from third-party sources. We do not guarantee the accuracy, completeness, or availability of any job listing. We are not responsible for the hiring decisions or employment practices of any employer.
              </p>
              <p className="text-muted-foreground mt-4">
                Users should verify job details directly with employers before applying or accepting any position.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">6. Intellectual Property</h2>
              <p className="text-muted-foreground">
                The Service and its original content, features, and functionality are owned by Trend Nova World Private Limited and are protected by international copyright, trademark, and other intellectual property laws.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">7. User Content</h2>
              <p className="text-muted-foreground">
                By submitting content to our Service (including resumes, profiles, or other information), you grant us a non-exclusive, worldwide, royalty-free license to use, display, and distribute such content for the purpose of providing and improving our Service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">8. Third-Party Links</h2>
              <p className="text-muted-foreground">
                Our Service may contain links to third-party websites or services. We are not responsible for the content, privacy policies, or practices of third-party sites. You access third-party links at your own risk.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">9. Disclaimer of Warranties</h2>
              <p className="text-muted-foreground">
                The Service is provided "as is" and "as available" without warranties of any kind, either express or implied. We do not warrant that the Service will be uninterrupted, error-free, or completely secure.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">10. Limitation of Liability</h2>
              <p className="text-muted-foreground">
                To the maximum extent permitted by law, Trend Nova World Private Limited shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the Service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">11. Indemnification</h2>
              <p className="text-muted-foreground">
                You agree to indemnify and hold harmless Trend Nova World Private Limited and its officers, directors, employees, and agents from any claims, damages, or expenses arising from your use of the Service or violation of these Terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">12. Governing Law</h2>
              <p className="text-muted-foreground">
                These Terms shall be governed by and construed in accordance with applicable laws, without regard to conflict of law provisions.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">13. Changes to Terms</h2>
              <p className="text-muted-foreground">
                We reserve the right to modify these Terms at any time. We will notify users of significant changes by posting a notice on our Service. Continued use of the Service after changes constitutes acceptance of the new Terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">14. Contact Us</h2>
              <p className="text-muted-foreground">
                If you have questions about these Terms, please contact us at:
              </p>
              <p className="text-muted-foreground mt-2">
                <strong>Trend Nova World Private Limited</strong><br />
                Website: <a href="https://trendnovaworld.com" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">trendnovaworld.com</a>
              </p>
            </section>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
