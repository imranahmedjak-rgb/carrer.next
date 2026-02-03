import { Helmet } from "react-helmet-async";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Mail, MapPin, Building2 } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy - CareerNest.cloud | Data Protection & Your Rights</title>
        <meta name="description" content="CareerNest.cloud Privacy Policy. Learn how Trend Nova World Limited (UK Company No. 16709289) protects your personal data in compliance with UK GDPR and Data Protection Act 2018." />
        <meta name="keywords" content="privacy policy, data protection, UK GDPR, personal data, CareerNest, Trend Nova World" />
        <link rel="canonical" href="https://careernest.cloud/privacy-policy" />
        <meta property="og:title" content="Privacy Policy - CareerNest.cloud" />
        <meta property="og:description" content="Learn how we protect your personal data in compliance with UK GDPR." />
        <meta property="og:url" content="https://careernest.cloud/privacy-policy" />
      </Helmet>
      
      <main className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold" data-testid="text-privacy-heading">
              Privacy Policy
            </h1>
            <p className="mt-2 text-muted-foreground" data-testid="text-privacy-updated">
              Last updated: February 2026
            </p>
          </div>

          <Card>
            <CardContent className="prose prose-slate dark:prose-invert max-w-none p-8">
              <section className="mb-8">
                <h2 className="text-xl font-semibold" data-testid="section-introduction">1. Introduction</h2>
                <p className="text-muted-foreground">
                  Trend Nova World Limited ("we," "our," or "us"), a company registered in England and Wales (Company No. 16709289), operates CareerNest.cloud (the "Service"). This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our Service.
                </p>
                <p className="text-muted-foreground">
                  We are committed to protecting your privacy and ensuring the security of your personal information in compliance with the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018. By using CareerNest.cloud, you agree to the collection and use of information in accordance with this policy.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold" data-testid="section-data-controller">2. Data Controller</h2>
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
                <h2 className="text-xl font-semibold">3. Information We Collect</h2>
                <h3 className="text-lg font-medium mt-4">3.1 Information You Provide</h3>
                <ul className="list-disc pl-6 text-muted-foreground">
                  <li>Contact information (name, email address, phone number)</li>
                  <li>Professional information (resume, work history, skills)</li>
                  <li>Account credentials</li>
                  <li>Job search preferences and saved jobs</li>
                  <li>Communications with our support team</li>
                </ul>

                <h3 className="text-lg font-medium mt-4">3.2 Automatically Collected Information</h3>
                <ul className="list-disc pl-6 text-muted-foreground">
                  <li>Device information (browser type, operating system)</li>
                  <li>Usage data (pages visited, time spent, click patterns)</li>
                  <li>IP address and approximate location</li>
                  <li>Cookies and similar tracking technologies</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">4. Legal Basis for Processing (UK GDPR)</h2>
                <p className="text-muted-foreground">We process your personal data based on the following lawful bases:</p>
                <ul className="list-disc pl-6 text-muted-foreground">
                  <li><strong>Consent:</strong> Where you have given explicit consent for specific processing</li>
                  <li><strong>Contract:</strong> Where processing is necessary to provide our services to you</li>
                  <li><strong>Legal Obligation:</strong> Where we must comply with UK law</li>
                  <li><strong>Legitimate Interests:</strong> Where processing is necessary for our legitimate business interests, balanced against your rights</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">5. How We Use Your Information</h2>
                <p className="text-muted-foreground">We use the collected information to:</p>
                <ul className="list-disc pl-6 text-muted-foreground">
                  <li>Provide and maintain our Service</li>
                  <li>Match you with relevant job opportunities</li>
                  <li>Personalise your experience and job recommendations</li>
                  <li>Send important notifications and updates</li>
                  <li>Improve our Service and develop new features</li>
                  <li>Analyse usage patterns and trends</li>
                  <li>Prevent fraud and ensure security</li>
                  <li>Comply with legal obligations</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">6. Information Sharing</h2>
                <p className="text-muted-foreground">We may share your information with:</p>
                <ul className="list-disc pl-6 text-muted-foreground">
                  <li><strong>Employers:</strong> When you apply for jobs or opt to share your profile</li>
                  <li><strong>Service Providers:</strong> Third parties that help us operate our Service</li>
                  <li><strong>Legal Requirements:</strong> When required by UK law or to protect our rights</li>
                  <li><strong>Business Transfers:</strong> In connection with mergers or acquisitions</li>
                </ul>
                <p className="text-muted-foreground mt-4">
                  We do not sell your personal information to third parties for marketing purposes.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">7. Data Security</h2>
                <p className="text-muted-foreground">
                  We implement appropriate technical and organisational security measures to protect your personal information, including encryption, secure servers, and access controls. However, no method of transmission over the Internet is 100% secure.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">8. Your Rights Under UK GDPR</h2>
                <p className="text-muted-foreground">You have the right to:</p>
                <ul className="list-disc pl-6 text-muted-foreground">
                  <li>Access your personal information</li>
                  <li>Rectify inaccurate data</li>
                  <li>Request erasure of your data ("right to be forgotten")</li>
                  <li>Object to processing of your data</li>
                  <li>Data portability</li>
                  <li>Withdraw consent at any time</li>
                  <li>Lodge a complaint with the Information Commissioner's Office (ICO)</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">9. Data Retention</h2>
                <p className="text-muted-foreground">
                  We retain your personal information for as long as necessary to provide our services and fulfil the purposes described in this policy, unless a longer retention period is required by UK law.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">10. International Data Transfers</h2>
                <p className="text-muted-foreground">
                  Your information may be transferred to and processed in countries outside the United Kingdom. When this occurs, we ensure appropriate safeguards are in place in accordance with UK data protection law, including Standard Contractual Clauses or adequacy decisions.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">11. Children's Privacy</h2>
                <p className="text-muted-foreground">
                  Our Service is not intended for individuals under the age of 16. We do not knowingly collect personal information from children under 16.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">12. Changes to This Policy</h2>
                <p className="text-muted-foreground">
                  We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold" data-testid="section-contact">13. Contact Us</h2>
                <p className="text-muted-foreground">
                  If you have questions about this Privacy Policy or wish to exercise your data protection rights, please contact us:
                </p>
                <div className="mt-4 rounded-lg bg-muted/50 p-4 text-muted-foreground" data-testid="contact-box">
                  <p><strong>Trend Nova World Limited</strong></p>
                  <p>27 Old Gloucester Street, London, WC1N 3AX, United Kingdom</p>
                  <p>Email: <a href="mailto:info@careernest.cloud" className="text-primary hover:underline" data-testid="link-contact-email">info@careernest.cloud</a></p>
                  <p className="mt-2 text-sm">You also have the right to lodge a complaint with the Information Commissioner's Office (ICO) at <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline" data-testid="link-ico">ico.org.uk</a></p>
                </div>
              </section>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}
