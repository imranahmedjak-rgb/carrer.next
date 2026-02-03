# CareerNest.cloud - Remote Job Board

## Overview
CareerNest.cloud is a professional remote job board application that connects job seekers with remote opportunities worldwide. The application integrates with the Adzuna API to provide real-time job listings from international companies.

**Operated by:** Trend Nova World Limited (UK Company No. 16709289)

## Tech Stack
- **Frontend**: React 18 with TypeScript, Tailwind CSS, shadcn/ui components
- **Backend**: Express.js with TypeScript
- **Routing**: wouter (client-side)
- **State Management**: TanStack Query (React Query)
- **Build Tool**: Vite
- **API Integration**: Adzuna Jobs API

## Project Structure
```
client/
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── header.tsx      # Sticky navigation header
│   │   ├── hero.tsx        # Hero section with search
│   │   ├── job-card.tsx    # Job listing card
│   │   ├── job-card-skeleton.tsx  # Loading skeleton
│   │   ├── footer.tsx      # 4-column footer (Trend Nova World branding)
│   │   └── theme-toggle.tsx # Dark/light mode toggle
│   ├── pages/              # Route pages
│   │   ├── home.tsx        # Main job listings page
│   │   ├── job-details.tsx # Single job view
│   │   ├── categories.tsx  # Browse by category
│   │   ├── career-resources.tsx  # Career development resources
│   │   ├── remote-work-guide.tsx # Remote work tips and guide
│   │   ├── privacy-policy.tsx    # Privacy Policy page
│   │   ├── terms-of-service.tsx  # Terms of Service page
│   │   ├── cookie-policy.tsx     # Cookie Policy page
│   │   ├── gdpr.tsx              # GDPR Compliance page
│   │   └── not-found.tsx   # 404 page
│   ├── App.tsx             # Main app with routing
│   └── index.css           # Theme configuration
server/
├── routes.ts               # API endpoints (Adzuna integration)
├── index.ts                # Express server setup
└── storage.ts              # In-memory storage (for future use)
shared/
└── schema.ts               # TypeScript types and Zod schemas
```

## Features
1. **Job Search**: Search by job title and location with real-time results
2. **Popular Searches**: Quick access to common job categories
3. **Job Listings**: Premium job cards with company, salary, and location info
4. **Load More Pagination**: Seamless loading of additional results
5. **Job Details**: Full job description with apply link
6. **Categories**: Browse jobs by category
7. **Dark/Light Mode**: Theme toggle with localStorage persistence
8. **Responsive Design**: Mobile-first, works on all devices
9. **Career Resources**: Professional development tips and guides
10. **Remote Work Guide**: Complete guide for remote workers
11. **Legal Pages**: Privacy Policy, Terms of Service, Cookie Policy, GDPR

## Routes
- `/` - Home page with job search and listings
- `/job/:id` - Job details page
- `/categories` - Browse jobs by category
- `/career-resources` - Career development resources
- `/remote-work-guide` - Remote work tips and guide
- `/privacy-policy` - Privacy Policy
- `/terms-of-service` - Terms of Service
- `/cookie-policy` - Cookie Policy
- `/gdpr` - GDPR Compliance

## API Endpoints
- `GET /api/jobs` - Search jobs (params: what, where, page, results_per_page)
- `GET /api/jobs/:id` - Get single job details
- `GET /api/categories` - Get job categories

## Environment Variables
- `ADZUNA_APP_ID` - Adzuna API application ID
- `ADZUNA_APP_KEY` - Adzuna API key

## Color Palette
- Primary Navy: #1e293b (slate-800)
- Clean White: #ffffff
- Action Blue: #3b82f6 (primary/blue-500)

## Corporate Identity
- **Company Name**: Trend Nova World Limited
- **Company Number**: 16709289
- **Registered**: England and Wales
- **Address**: 27 Old Gloucester Street, London, WC1N 3AX, United Kingdom
- **Email**: info@careernest.cloud
- **Website**: trendnovaworld.com
- **Social Media**:
  - LinkedIn: linkedin.com/company/trendnovaworld
  - X (Twitter): x.com/trendnovaworld
  - Facebook: facebook.com/trendnovaworld
  - Instagram: instagram.com/trendnovaworld

## SEO Implementation
- Comprehensive meta tags (title, description, keywords)
- Open Graph tags for social sharing
- Twitter Card tags
- Structured Data (JSON-LD) for Organization, WebSite, and JobPosting
- Canonical URLs
- Geographic tags for UK location
- Search action schema for Google

## Running the Application
The application runs with `npm run dev` which starts both the Express backend and Vite frontend on port 5000.

## Recent Changes
- Initial implementation of CareerNest.cloud (February 2026)
- Adzuna API integration for real-time job listings
- Professional Navy/Blue theme implementation
- Responsive header with navigation and theme toggle
- Hero section with search functionality
- Job listings with "Load More" pagination
- Job details page with full description
- Categories browsing page
- Professional 4-column footer with Trend Nova World branding
- Added Career Resources page
- Added Remote Work Guide page
- Added legal pages (Privacy Policy, Terms of Service, Cookie Policy, GDPR)
- Comprehensive SEO implementation with structured data
- UK company details and contact information throughout
