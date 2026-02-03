import { Card, CardContent } from "@/components/ui/card";
import { Cookie } from "lucide-react";

export default function CookiePolicy() {
  return (
    <main className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Cookie className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold" data-testid="text-cookie-heading">
            Cookie Policy
          </h1>
          <p className="mt-2 text-muted-foreground">
            Last updated: February 2026
          </p>
        </div>

        <Card>
          <CardContent className="prose prose-slate dark:prose-invert max-w-none p-8">
            <section className="mb-8">
              <h2 className="text-xl font-semibold">1. What Are Cookies?</h2>
              <p className="text-muted-foreground">
                Cookies are small text files that are stored on your device when you visit a website. They help websites remember your preferences and improve your browsing experience. Cookies can be "session" cookies (deleted when you close your browser) or "persistent" cookies (remain until they expire or you delete them).
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">2. How We Use Cookies</h2>
              <p className="text-muted-foreground">
                CareerNest.cloud, operated by Trend Nova World Private Limited, uses cookies and similar technologies to:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground">
                <li>Keep you signed in to your account</li>
                <li>Remember your preferences (such as dark/light mode)</li>
                <li>Understand how you use our Service</li>
                <li>Improve our Service and develop new features</li>
                <li>Provide personalized job recommendations</li>
                <li>Analyze website traffic and usage patterns</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">3. Types of Cookies We Use</h2>
              
              <h3 className="text-lg font-medium mt-4">3.1 Essential Cookies</h3>
              <p className="text-muted-foreground">
                These cookies are necessary for the website to function properly. They enable core features like security, network management, and account access. You cannot opt out of these cookies.
              </p>

              <h3 className="text-lg font-medium mt-4">3.2 Functional Cookies</h3>
              <p className="text-muted-foreground">
                These cookies remember your preferences and settings to provide a more personalized experience. Examples include remembering your preferred theme (dark/light mode) and language settings.
              </p>

              <h3 className="text-lg font-medium mt-4">3.3 Analytics Cookies</h3>
              <p className="text-muted-foreground">
                These cookies help us understand how visitors interact with our website by collecting information anonymously. This data helps us improve our Service and user experience.
              </p>

              <h3 className="text-lg font-medium mt-4">3.4 Performance Cookies</h3>
              <p className="text-muted-foreground">
                These cookies collect information about how you use our website, such as which pages you visit most often. This helps us optimize the performance and speed of our Service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">4. Third-Party Cookies</h2>
              <p className="text-muted-foreground">
                We may use third-party services that set their own cookies. These services include:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground">
                <li><strong>Analytics providers:</strong> To help us understand website usage</li>
                <li><strong>Job aggregation services:</strong> To display relevant job listings</li>
                <li><strong>Social media platforms:</strong> When you interact with social sharing features</li>
              </ul>
              <p className="text-muted-foreground mt-4">
                We do not control third-party cookies. Please refer to the respective privacy policies of these services for more information.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">5. Managing Cookies</h2>
              <p className="text-muted-foreground">
                You can control and manage cookies in several ways:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground">
                <li><strong>Browser settings:</strong> Most browsers allow you to view, delete, and block cookies through their settings menu</li>
                <li><strong>Do Not Track:</strong> You can enable "Do Not Track" in your browser settings</li>
                <li><strong>Third-party tools:</strong> Various browser extensions can help manage cookies</li>
              </ul>
              <p className="text-muted-foreground mt-4">
                Please note that disabling certain cookies may affect the functionality of our Service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">6. Cookie Retention</h2>
              <p className="text-muted-foreground">
                The retention period for cookies varies depending on their purpose:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground">
                <li><strong>Session cookies:</strong> Deleted when you close your browser</li>
                <li><strong>Preference cookies:</strong> Typically retained for 1 year</li>
                <li><strong>Analytics cookies:</strong> Typically retained for up to 2 years</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">7. Local Storage</h2>
              <p className="text-muted-foreground">
                In addition to cookies, we may use local storage to save certain preferences on your device. Local storage works similarly to cookies but can store larger amounts of data. You can clear local storage through your browser settings.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">8. Updates to This Policy</h2>
              <p className="text-muted-foreground">
                We may update this Cookie Policy from time to time. Any changes will be posted on this page with an updated revision date. We encourage you to review this policy periodically.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">9. Contact Us</h2>
              <p className="text-muted-foreground">
                If you have questions about our use of cookies, please contact us at:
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
