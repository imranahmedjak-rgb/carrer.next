import { Link } from "wouter";
import { Globe, Linkedin, Twitter, Facebook, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-slate-900 text-slate-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary">
                  <Globe className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold tracking-tight text-white">
                  Trend Nova World
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Trend Nova World Private Limited
              </p>
            </div>
            <p className="text-sm text-slate-400">
              Trend Nova World operates at an international level, delivering strategic, cross-sector solutions across HR, logistics, real estate, fashion, technology & education, and sustainable development. We partner with organizations, institutions, and enterprises to enable growth, efficiency, and long-term impact across global markets.
            </p>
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

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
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
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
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
                  GDPR
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="text-slate-400">
                For inquiries and partnerships, visit our website or connect with us on social media.
              </li>
              <li>
                <a 
                  href="https://trendnovaworld.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-primary"
                >
                  Visit Website
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-8 text-center text-sm text-slate-400">
          <p>&copy; {new Date().getFullYear()} Trend Nova World Private Limited. All rights reserved.</p>
          <p className="mt-1 text-xs text-slate-500">
            CareerNest.cloud is a service provided by Trend Nova World
          </p>
        </div>
      </div>
    </footer>
  );
}
