import { Helmet } from "react-helmet-async";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShieldCheck, CheckCircle, Mail, MapPin, Building2 } from "lucide-react";

export default function GDPR() {
  return (
    <>
      <Helmet>
        <title>GDPR & UK Data Protection - CareerNest.cloud | Your Data Rights</title>
        <meta name="description" content="CareerNest.cloud GDPR Compliance. Learn about your data protection rights under UK GDPR and EU GDPR. Trend Nova World Limited is committed to protecting your personal data." />
        <meta name="keywords" content="GDPR, UK GDPR, data protection, data rights, privacy, ICO, CareerNest, Trend Nova World" />
        <link rel="canonical" href="https://careernest.cloud/gdpr" />
        <meta property="og:title" content="GDPR Compliance - CareerNest.cloud" />
        <meta property="og:description" content="Your data protection rights under UK and EU GDPR law." />
        <meta property="og:url" content="https://careernest.cloud/gdpr" />
      </Helmet>

      <main className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <ShieldCheck className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold" data-testid="text-gdpr-heading">
              GDPR & UK Data Protection
            </h1>
            <p className="mt-2 text-muted-foreground" data-testid="text-gdpr-subtitle">
              Your data protection rights under UK and EU law
            </p>
          </div>

          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="mb-4 text-xl font-semibold" data-testid="section-commitment">Our Commitment to Data Protection</h2>
              <p className="text-muted-foreground">
                Trend Nova World Limited is committed to protecting your personal data in full compliance with the UK General Data Protection Regulation (UK GDPR), the EU General Data Protection Regulation (GDPR), and the Data Protection Act 2018. As a UK-registered company, we adhere to the highest standards of data protection.
              </p>
              <div className="mt-6 rounded-lg bg-muted/50 p-4 text-muted-foreground" data-testid="company-details-box">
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
            </CardContent>
          </Card>

          <Card>
            <CardContent className="prose prose-slate dark:prose-invert max-w-none p-8">
              <section className="mb-8">
                <h2 className="text-xl font-semibold" data-testid="section-your-rights">1. Your Rights Under UK GDPR & GDPR</h2>
                <p className="text-muted-foreground">
                  As an individual, you have the following rights regarding your personal data:
                </p>
                
                <div className="mt-4 space-y-4">
                  <div className="flex items-start gap-3" data-testid="right-access">
                    <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500" />
                    <div>
                      <h3 className="font-medium">Right of Access (Article 15)</h3>
                      <p className="text-sm text-muted-foreground">You have the right to request copies of your personal data we hold. We will respond within one month.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3" data-testid="right-rectification">
                    <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500" />
                    <div>
                      <h3 className="font-medium">Right to Rectification (Article 16)</h3>
                      <p className="text-sm text-muted-foreground">You have the right to request correction of inaccurate or incomplete personal data.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3" data-testid="right-erasure">
                    <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500" />
                    <div>
                      <h3 className="font-medium">Right to Erasure (Article 17)</h3>
                      <p className="text-sm text-muted-foreground">You have the right to request deletion of your personal data under certain conditions ("right to be forgotten").</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3" data-testid="right-restrict">
                    <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500" />
                    <div>
                      <h3 className="font-medium">Right to Restrict Processing (Article 18)</h3>
                      <p className="text-sm text-muted-foreground">You have the right to request that we limit the processing of your personal data.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3" data-testid="right-portability">
                    <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500" />
                    <div>
                      <h3 className="font-medium">Right to Data Portability (Article 20)</h3>
                      <p className="text-sm text-muted-foreground">You have the right to receive your personal data in a structured, commonly used, machine-readable format.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3" data-testid="right-object">
                    <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500" />
                    <div>
                      <h3 className="font-medium">Right to Object (Article 21)</h3>
                      <p className="text-sm text-muted-foreground">You have the right to object to the processing of your personal data for certain purposes, including direct marketing.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3" data-testid="right-withdraw">
                    <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500" />
                    <div>
                      <h3 className="font-medium">Right to Withdraw Consent</h3>
                      <p className="text-sm text-muted-foreground">You have the right to withdraw your consent at any time where we rely on consent for processing.</p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">2. Legal Basis for Processing</h2>
                <p className="text-muted-foreground">
                  We process your personal data based on one or more of the following lawful bases under Article 6 of the UK GDPR:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground">
                  <li><strong>Consent (Article 6(1)(a)):</strong> You have given explicit consent for specific processing purposes</li>
                  <li><strong>Contract (Article 6(1)(b)):</strong> Processing is necessary for the performance of our services</li>
                  <li><strong>Legal Obligation (Article 6(1)(c)):</strong> Processing is necessary to comply with UK legal requirements</li>
                  <li><strong>Legitimate Interests (Article 6(1)(f)):</strong> Processing is necessary for our legitimate business interests, provided your rights don't override these interests</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">3. Categories of Personal Data</h2>
                <p className="text-muted-foreground">
                  We collect and process the following categories of personal data:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground">
                  <li>Identity data (name, username)</li>
                  <li>Contact data (email address, phone number)</li>
                  <li>Professional data (CV, work history, skills)</li>
                  <li>Technical data (IP address, browser type, device information)</li>
                  <li>Usage data (how you interact with our Service)</li>
                  <li>Preference data (job search criteria, saved jobs)</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">4. International Data Transfers</h2>
                <p className="text-muted-foreground">
                  Your personal data may be transferred to and processed in countries outside the United Kingdom and European Economic Area (EEA). When this occurs, we ensure that:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground">
                  <li>The recipient country has an adequacy decision from the UK Government or European Commission</li>
                  <li>We use UK/EU Standard Contractual Clauses (SCCs) approved by the ICO/European Commission</li>
                  <li>Appropriate supplementary security measures are in place</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">5. Data Retention</h2>
                <p className="text-muted-foreground">
                  We retain your personal data only for as long as necessary to fulfil the purposes for which it was collected, including legal, accounting, or reporting requirements. Retention periods vary based on the type of data and processing purpose.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold">6. Data Security</h2>
                <p className="text-muted-foreground">
                  We implement appropriate technical and organisational measures to ensure a level of security appropriate to the risk, including:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground">
                  <li>Encryption of personal data in transit and at rest</li>
                  <li>Regular security assessments and penetration testing</li>
                  <li>Access controls and authentication measures</li>
                  <li>Staff training on data protection</li>
                  <li>Incident response and breach notification procedures</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold" data-testid="section-supervisory">7. Supervisory Authority</h2>
                <p className="text-muted-foreground">
                  If you believe your data protection rights have been violated, you have the right to lodge a complaint with the UK's supervisory authority:
                </p>
                <div className="mt-4 rounded-lg bg-muted/50 p-4 text-muted-foreground" data-testid="ico-details-box">
                  <p><strong>Information Commissioner's Office (ICO)</strong></p>
                  <p>Wycliffe House, Water Lane, Wilmslow, Cheshire SK9 5AF</p>
                  <p>Website: <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline" data-testid="link-ico">ico.org.uk</a></p>
                  <p>Helpline: 0303 123 1113</p>
                </div>
                <p className="text-muted-foreground mt-4">
                  For EU residents, you may also contact your local Data Protection Authority.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold" data-testid="section-contact">8. Contact Us</h2>
                <p className="text-muted-foreground">
                  To exercise any of your rights or for any questions regarding data protection:
                </p>
                <div className="mt-4 rounded-lg bg-muted/50 p-4 text-muted-foreground" data-testid="contact-box">
                  <p><strong>Trend Nova World Limited</strong></p>
                  <p>27 Old Gloucester Street, London, WC1N 3AX, United Kingdom</p>
                  <p>Email: <a href="mailto:info@careernest.cloud" className="text-primary hover:underline" data-testid="link-contact-email">info@careernest.cloud</a></p>
                  <p className="mt-2 text-sm">We will respond to your request within one month as required by law.</p>
                </div>
              </section>
            </CardContent>
          </Card>

          <Card className="mt-8 bg-primary/5">
            <CardContent className="p-8 text-center">
              <ShieldCheck className="mx-auto mb-4 h-12 w-12 text-primary" />
              <h2 className="mb-2 text-xl font-semibold" data-testid="text-cta-heading">Exercise Your Data Rights</h2>
              <p className="mb-6 text-muted-foreground">
                To submit a data subject access request or exercise any of your rights, please email us.
              </p>
              <a href="mailto:info@careernest.cloud">
                <Button data-testid="button-contact-gdpr">
                  <Mail className="mr-2 h-4 w-4" />
                  info@careernest.cloud
                </Button>
              </a>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}
