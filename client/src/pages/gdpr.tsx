import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShieldCheck, CheckCircle } from "lucide-react";

export default function GDPR() {
  return (
    <main className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <ShieldCheck className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold" data-testid="text-gdpr-heading">
            GDPR Compliance
          </h1>
          <p className="mt-2 text-muted-foreground">
            Your data protection rights under EU law
          </p>
        </div>

        <Card className="mb-8">
          <CardContent className="p-8">
            <h2 className="mb-4 text-xl font-semibold">Our Commitment to GDPR</h2>
            <p className="text-muted-foreground">
              Trend Nova World Private Limited is committed to protecting your personal data in compliance with the General Data Protection Regulation (GDPR). This page outlines your rights as a data subject and how we process your personal information.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="prose prose-slate dark:prose-invert max-w-none p-8">
            <section className="mb-8">
              <h2 className="text-xl font-semibold">1. Your Rights Under GDPR</h2>
              <p className="text-muted-foreground">
                As a resident of the European Union, you have the following rights regarding your personal data:
              </p>
              
              <div className="mt-4 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500" />
                  <div>
                    <h3 className="font-medium">Right to Access</h3>
                    <p className="text-sm text-muted-foreground">You have the right to request copies of your personal data we hold.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500" />
                  <div>
                    <h3 className="font-medium">Right to Rectification</h3>
                    <p className="text-sm text-muted-foreground">You have the right to request correction of inaccurate or incomplete personal data.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500" />
                  <div>
                    <h3 className="font-medium">Right to Erasure ("Right to be Forgotten")</h3>
                    <p className="text-sm text-muted-foreground">You have the right to request deletion of your personal data under certain conditions.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500" />
                  <div>
                    <h3 className="font-medium">Right to Restrict Processing</h3>
                    <p className="text-sm text-muted-foreground">You have the right to request that we limit the processing of your personal data.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500" />
                  <div>
                    <h3 className="font-medium">Right to Data Portability</h3>
                    <p className="text-sm text-muted-foreground">You have the right to receive your personal data in a structured, commonly used format.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500" />
                  <div>
                    <h3 className="font-medium">Right to Object</h3>
                    <p className="text-sm text-muted-foreground">You have the right to object to the processing of your personal data for certain purposes.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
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
                We process your personal data based on one or more of the following legal bases:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground">
                <li><strong>Consent:</strong> You have given explicit consent for specific processing purposes</li>
                <li><strong>Contract:</strong> Processing is necessary for the performance of our services</li>
                <li><strong>Legal Obligation:</strong> Processing is necessary to comply with legal requirements</li>
                <li><strong>Legitimate Interests:</strong> Processing is necessary for our legitimate business interests, provided your rights don't override these interests</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">3. Data We Collect</h2>
              <p className="text-muted-foreground">
                We collect and process the following categories of personal data:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground">
                <li>Identity data (name, username)</li>
                <li>Contact data (email address, phone number)</li>
                <li>Professional data (resume, work history, skills)</li>
                <li>Technical data (IP address, browser type, device information)</li>
                <li>Usage data (how you interact with our Service)</li>
                <li>Preference data (job search criteria, saved jobs)</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">4. International Data Transfers</h2>
              <p className="text-muted-foreground">
                Your personal data may be transferred to and processed in countries outside the European Economic Area (EEA). When this occurs, we ensure that:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground">
                <li>The recipient country has adequate data protection laws</li>
                <li>We use Standard Contractual Clauses approved by the European Commission</li>
                <li>Appropriate security measures are in place to protect your data</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">5. Data Retention</h2>
              <p className="text-muted-foreground">
                We retain your personal data only for as long as necessary to fulfill the purposes for which it was collected, including legal, accounting, or reporting requirements. Retention periods vary based on the type of data and processing purpose.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">6. Data Security</h2>
              <p className="text-muted-foreground">
                We implement appropriate technical and organizational measures to ensure a level of security appropriate to the risk, including:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground">
                <li>Encryption of personal data in transit and at rest</li>
                <li>Regular security assessments and testing</li>
                <li>Access controls and authentication measures</li>
                <li>Staff training on data protection</li>
                <li>Incident response procedures</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">7. Data Protection Officer</h2>
              <p className="text-muted-foreground">
                For questions about our GDPR compliance or to exercise your data protection rights, please contact us through our website. We will respond to your request within 30 days.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold">8. Right to Lodge a Complaint</h2>
              <p className="text-muted-foreground">
                If you believe your data protection rights have been violated, you have the right to lodge a complaint with a supervisory authority in the EU Member State of your residence, place of work, or where the alleged infringement occurred.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">9. Contact Us</h2>
              <p className="text-muted-foreground">
                To exercise any of your rights or for any questions regarding GDPR compliance:
              </p>
              <p className="text-muted-foreground mt-2">
                <strong>Trend Nova World Private Limited</strong><br />
                Website: <a href="https://trendnovaworld.com" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">trendnovaworld.com</a>
              </p>
            </section>
          </CardContent>
        </Card>

        <Card className="mt-8 bg-primary/5">
          <CardContent className="p-8 text-center">
            <ShieldCheck className="mx-auto mb-4 h-12 w-12 text-primary" />
            <h2 className="mb-2 text-xl font-semibold">Exercise Your Rights</h2>
            <p className="mb-6 text-muted-foreground">
              To submit a data subject request, please visit our main website and contact our team.
            </p>
            <a href="https://trendnovaworld.com" target="_blank" rel="noopener noreferrer">
              <Button>Contact Us</Button>
            </a>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
