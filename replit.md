# CareerNest.cloud - Remote Job Board

## Overview
CareerNest.cloud is a professional remote job board application that connects job seekers with remote opportunities worldwide. The application integrates with the Adzuna API to provide real-time job listings from international companies.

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
│   │   ├── footer.tsx      # 4-column footer
│   │   └── theme-toggle.tsx # Dark/light mode toggle
│   ├── pages/              # Route pages
│   │   ├── home.tsx        # Main job listings page
│   │   ├── job-details.tsx # Single job view
│   │   ├── categories.tsx  # Browse by category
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
- Professional 4-column footer
