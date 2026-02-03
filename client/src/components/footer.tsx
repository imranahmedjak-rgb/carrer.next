import { Link } from "wouter";
import { Briefcase, Linkedin, Twitter, Facebook, Instagram, Globe, Mail, MapPin, Building2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-slate-900 text-slate-300" data-testid="footer-main">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2" data-testid="link-footer-logo">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary">
                <Briefcase className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                CareerNest<span className="text-primary">.cloud</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400" data-testid="text-footer-description">
              Your trusted global platform for discovering remote job opportunities. We connect talented professionals with leading companies worldwide, helping you build your dream career from anywhere.
            </p>
            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Mail className="h-4 w-4 text-primary" />
                <a 
                  href="mailto:info@careernest.cloud" 
                  className="hover:text-primary transition-colors"
                  data-testid="link-footer-email"
                >
                  info@careernest.cloud
                </a>
              </div>
              <div className="flex items-start gap-2 text-sm text-slate-400" data-testid="text-footer-address">
                <MapPin className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                <span>27 Old Gloucester Street, London, WC1N 3AX, United Kingdom</span>
              </div>
            </div>
            <div className="flex gap-4 pt-2">
              <a
                href="https://linkedin.com/company/trendnovaworld"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 transition-colors hover:text-primary"
                aria-label="LinkedIn"
                data-testid="link-linkedin"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://x.com/trendnovaworld"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 transition-colors hover:text-primary"
                aria-label="X (Twitter)"
                data-testid="link-twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com/trendnovaworld"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 transition-colors hover:text-primary"
                aria-label="Facebook"
                data-testid="link-facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com/trendnovaworld"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 transition-colors hover:text-primary"
                aria-label="Instagram"
                data-testid="link-instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white" data-testid="text-footer-section-jobseekers">
              For Job Seekers
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="transition-colors hover:text-primary" data-testid="link-browse-jobs">
                  Browse Jobs
                </Link>
              </li>
              <li>
                <Link href="/categories" className="transition-colors hover:text-primary" data-testid="link-job-categories">
                  Job Categories
                </Link>
              </li>
              <li>
                <Link href="/career-resources" className="transition-colors hover:text-primary" data-testid="link-career-resources">
                  Career Resources
                </Link>
              </li>
              <li>
                <Link href="/remote-work-guide" className="transition-colors hover:text-primary" data-testid="link-remote-guide">
                  Remote Work Guide
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white" data-testid="text-footer-section-employers">
              For Employers
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/post-job" className="transition-colors hover:text-primary" data-testid="link-post-job">
                  Post a Job - $5
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white" data-testid="text-footer-section-legal">
              Legal
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/privacy-policy" className="transition-colors hover:text-primary" data-testid="link-privacy">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="transition-colors hover:text-primary" data-testid="link-terms">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="transition-colors hover:text-primary" data-testid="link-cookie">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/gdpr" className="transition-colors hover:text-primary" data-testid="link-gdpr">
                  GDPR Compliance
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white" data-testid="text-footer-section-company">
              Company
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-2" data-testid="text-company-info">
                <Building2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-white" data-testid="text-company-name">Trend Nova World Limited</p>
                  <p className="text-slate-500 text-xs" data-testid="text-company-number">UK Company No. 16709289</p>
                  <p className="text-slate-500 text-xs" data-testid="text-company-registration">Registered in England & Wales</p>
                </div>
              </div>
              <p className="text-sm text-slate-400" data-testid="text-company-description">
                A UK registered company delivering strategic cross-sector solutions across HR, technology, and professional services globally.
              </p>
              <a
                href="https://trendnovaworld.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
                data-testid="link-website"
              >
                <Globe className="h-4 w-4" />
                trendnovaworld.com
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-8" data-testid="footer-bottom">
          <div className="flex flex-col items-center justify-between gap-4 text-center text-sm text-slate-400 md:flex-row md:text-left">
            <div>
              <p data-testid="text-copyright">&copy; {new Date().getFullYear()} CareerNest.cloud. All rights reserved.</p>
              <p className="mt-1 text-xs text-slate-500" data-testid="text-operator">
                Operated by Trend Nova World Limited | Registered in England & Wales | Company No. 16709289
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500" data-testid="text-trust-badge">
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-green-500"></span>
                Secure & Trusted
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
