import { Helmet } from "react-helmet-async";
import { Card, CardContent } from "@/components/ui/card";
import { Cookie, Mail, MapPin, Building2 } from "lucide-react";

export default function CookiePolicy() {
  return (
    <>
      <Helmet>
        <title>Cookie Policy - CareerNest.cloud | How We Use Cookies</title>
        <meta name="description" content="CareerNest.cloud Cookie Policy. Learn how we use cookies and similar technologies on our job board platform, and how you can manage your cookie preferences." />
        <meta name="keywords" content="cookie policy, cookies, tracking, privacy, CareerNest, Trend Nova World" />
        <link rel="canonical" href="https://careernest.cloud/cookie-policy" />
        <meta property="og:title" content="Cookie Policy - CareerNest.cloud" />
        <meta property="og:description" content="Learn how we use cookies on CareerNest.cloud." />
        <meta property="og:url" content="https://careernest.cloud/cookie-policy" />
      </Helmet>

      <main className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Cookie className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold" data-testid="text-cookie-heading">
              Cookie Policy
            </h1>
            <p className="mt-2 text-muted-foreground" data-testid="text-cookie-updated">
              Last updated: February 2026
            </p>
          </div>

          <Card>
            <CardContent className="prose prose-slate dark:prose-invert max-w-none p-8">
              <section className="mb-8">
                <h2 className="text-xl font-semibold" data-testid="section-what-are-cookies">1. What Are Cookies?</h2>
                <p className="text-muted-foreground">
                  Cookies are small text files that are stored on your device when you visit a website. They help websites remember your preferences and improve your browsing experience. Cookies can be "session" cookies (deleted when you close your browser) or "persistent" cookies (remain until they expire or you delete them).
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold" data-testid="section-about-us">2. About Us</h2>
                <p className="text-muted-foreground">
                  CareerNest.cloud is operated by Trend Nova World Limited, a company registered in England and Wales.
                </p>
                <div className="mt-4 rounded-lg bg-muted/50 p-4 text-muted-foreground" data-testid="company-details-box">
                  <div className="flex items-start gap-3">
                    <Building2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground" data-testid="text-company-name">Trend Nova World Limited</p>
                      <p data-testid="text-company-reg">Company Registration No: 16709289</p>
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
                <h2 className="text-xl font-semibold">3. How We Use Cookies</h2>
                <p className="text-muted-foreground">
                  We use cookies and similar technologies to:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground">
                  <li>Keep you signed in to your account</li>
                  <li>Remember your preferences (such as dark/light mode)</li>
                  <li>Understand how you use our Service</li>
                  <li>Improve our Service and develop new features</li>
                  <li>Provide personalised job recommendations</li>
                  <li>Analyse website traffic and usage patterns</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">4. Types of Cookies We Use</h2>
                
                <h3 className="text-lg font-medium mt-4">4.1 Strictly Necessary Cookies</h3>
                <p className="text-muted-foreground">
                  These cookies are essential for the website to function properly. They enable core features like security, network management, and account access. You cannot opt out of these cookies as they are necessary for the Service to work.
                </p>

                <h3 className="text-lg font-medium mt-4">4.2 Functional Cookies</h3>
                <p className="text-muted-foreground">
                  These cookies remember your preferences and settings to provide a more personalised experience. Examples include remembering your preferred theme (dark/light mode) and language settings.
                </p>

                <h3 className="text-lg font-medium mt-4">4.3 Analytics Cookies</h3>
                <p className="text-muted-foreground">
                  These cookies help us understand how visitors interact with our website by collecting information anonymously. This data helps us improve our Service and user experience.
                </p>

                <h3 className="text-lg font-medium mt-4">4.4 Performance Cookies</h3>
                <p className="text-muted-foreground">
                  These cookies collect information about how you use our website, such as which pages you visit most often. This helps us optimise the performance and speed of our Service.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">5. Third-Party Cookies</h2>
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
                <h2 className="text-xl font-semibold">6. Your Cookie Choices</h2>
                <p className="text-muted-foreground">
                  Under UK law, you have the right to control cookies. You can manage cookies in several ways:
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
                <h2 className="text-xl font-semibold">7. Cookie Retention</h2>
                <p className="text-muted-foreground">
                  The retention period for cookies varies depending on their purpose:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground">
                  <li><strong>Session cookies:</strong> Deleted when you close your browser</li>
                  <li><strong>Preference cookies:</strong> Typically retained for up to 1 year</li>
                  <li><strong>Analytics cookies:</strong> Typically retained for up to 2 years</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">8. Local Storage</h2>
                <p className="text-muted-foreground">
                  In addition to cookies, we may use local storage to save certain preferences on your device. Local storage works similarly to cookies but can store larger amounts of data. You can clear local storage through your browser settings.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">9. Updates to This Policy</h2>
                <p className="text-muted-foreground">
                  We may update this Cookie Policy from time to time. Any changes will be posted on this page with an updated revision date. We encourage you to review this policy periodically.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold" data-testid="section-contact">10. Contact Us</h2>
                <p className="text-muted-foreground">
                  If you have questions about our use of cookies, please contact us:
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
