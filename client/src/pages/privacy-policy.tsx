import { Card, CardContent } from "@/components/ui/card";
import { Shield } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <main className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Shield className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold" data-testid="text-privacy-heading">
            Privacy Policy
          </h1>
          <p className="mt-2 text-muted-foreground">
            Last updated: February 2026
          </p>
        </div>

        <Card>
          <CardContent className="prose prose-slate dark:prose-invert max-w-none p-8">
            <section className="mb-8">
              <h2 className="text-xl font-semibold">1. Introduction</h2>
              <p className="text-muted-foreground">
                Trend Nova World Private Limited ("we," "our," or "us") operates CareerNest.cloud (the "Service"). This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our Service.
              </p>
              <p className="text-muted-foreground">
                We are committed to protecting your privacy and ensuring the security of your personal information. By using CareerNest.cloud, you agree to the collection and use of information in accordance with this policy.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">2. Information We Collect</h2>
              <h3 className="text-lg font-medium mt-4">2.1 Information You Provide</h3>
              <ul className="list-disc pl-6 text-muted-foreground">
                <li>Contact information (name, email address, phone number)</li>
                <li>Professional information (resume, work history, skills)</li>
                <li>Account credentials</li>
                <li>Job search preferences and saved jobs</li>
                <li>Communications with our support team</li>
              </ul>

              <h3 className="text-lg font-medium mt-4">2.2 Automatically Collected Information</h3>
              <ul className="list-disc pl-6 text-muted-foreground">
                <li>Device information (browser type, operating system)</li>
                <li>Usage data (pages visited, time spent, click patterns)</li>
                <li>IP address and approximate location</li>
                <li>Cookies and similar tracking technologies</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">3. How We Use Your Information</h2>
              <p className="text-muted-foreground">We use the collected information to:</p>
              <ul className="list-disc pl-6 text-muted-foreground">
                <li>Provide and maintain our Service</li>
                <li>Match you with relevant job opportunities</li>
                <li>Personalize your experience and job recommendations</li>
                <li>Send important notifications and updates</li>
                <li>Improve our Service and develop new features</li>
                <li>Analyze usage patterns and trends</li>
                <li>Prevent fraud and ensure security</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">4. Information Sharing</h2>
              <p className="text-muted-foreground">We may share your information with:</p>
              <ul className="list-disc pl-6 text-muted-foreground">
                <li><strong>Employers:</strong> When you apply for jobs or opt to share your profile</li>
                <li><strong>Service Providers:</strong> Third parties that help us operate our Service</li>
                <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
                <li><strong>Business Transfers:</strong> In connection with mergers or acquisitions</li>
              </ul>
              <p className="text-muted-foreground mt-4">
                We do not sell your personal information to third parties for marketing purposes.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">5. Data Security</h2>
              <p className="text-muted-foreground">
                We implement appropriate technical and organizational security measures to protect your personal information, including encryption, secure servers, and access controls. However, no method of transmission over the Internet is 100% secure.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">6. Your Rights</h2>
              <p className="text-muted-foreground">You have the right to:</p>
              <ul className="list-disc pl-6 text-muted-foreground">
                <li>Access your personal information</li>
                <li>Correct inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Object to processing of your data</li>
                <li>Data portability</li>
                <li>Withdraw consent at any time</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">7. Data Retention</h2>
              <p className="text-muted-foreground">
                We retain your personal information for as long as necessary to provide our services and fulfill the purposes described in this policy, unless a longer retention period is required by law.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">8. International Data Transfers</h2>
              <p className="text-muted-foreground">
                Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place for such transfers in accordance with applicable data protection laws.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">9. Children's Privacy</h2>
              <p className="text-muted-foreground">
                Our Service is not intended for individuals under the age of 16. We do not knowingly collect personal information from children under 16.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">10. Changes to This Policy</h2>
              <p className="text-muted-foreground">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">11. Contact Us</h2>
              <p className="text-muted-foreground">
                If you have questions about this Privacy Policy, please contact us at:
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
