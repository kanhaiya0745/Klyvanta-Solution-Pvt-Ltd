# Klyvanta Solution Pvt Ltd — Complete AC & HVAC Solutions

Full-stack web application for **Klyvanta Solution Pvt Ltd** built with:
- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, React Router v7, Framer Motion, Lucide Icons
- **Backend:** Node.js, Express, TypeScript, Zod validation, Helmet, CORS
- **Database:** MySQL 8+ (`mysql2/promise`) with normalized schema & idempotent seed scripts

> **Data Source:** All company details, services, AMC/CAMC plans, leadership/directors, statistics, process steps, spaces served, client testimonials, FAQs, career openings, and contact information are sourced strictly from [https://klyvantasolutionpvtltd.com/](https://klyvantasolutionpvtltd.com/).

## Project Structure

```text
├── database/
│   ├── schema.sql        # Normalized MySQL 8+ DDL for all site & submission tables
│   └── seed.sql          # Idempotent seed data from klyvantasolutionpvtltd.com
├── server/               # Node.js / Express + TypeScript API
│   ├── .env.example
│   └── src/
│       ├── config/       # Env config & mysql2 connection pool
│       ├── data/         # Canonical seed dataset
│       ├── db/init.ts    # Automated schema + seed runner (`npm run db:init`)
│       ├── middleware/   # Error handling & optional admin token auth
│       └── routes/       # Site content, enquiries, applications, live weather
├── client/               # React + TypeScript + Vite SPA
│   ├── public/images/    # Authentic director/testimonial photos + HVAC visuals
│   └── src/
│       ├── components/   # Navbar, HeroSlider + Cooling Dial, QuoteForm, Footer, modals
│       ├── pages/        # Home, About, Services, Our Strength, Projects, Careers, Contact, Staff Portal
│       └── lib/api.ts    # Typed REST API client
└── package.json
```

## Quick Start

### 1. Install Dependencies
```bash
npm run install:all
```

### 2. Configure MySQL & Environment
Copy `server/.env.example` to `server/.env` and set your MySQL credentials:
```env
PORT=5000
NODE_ENV=development
CLIENT_ORIGIN=http://localhost:5173

DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=klyvanta_hvac

# Optional bearer token to protect GET/PATCH admin endpoints
ADMIN_TOKEN=
```

Ensure MySQL 8+ is running, then initialize and seed the database:
```bash
npm run db:init
```
*(You can also import `database/schema.sql` and `database/seed.sql` directly via MySQL Workbench or phpMyAdmin.)*

### 3. Run in Development
```bash
npm run dev
```
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000/api/health`
- Staff Portal: `http://localhost:5173/admin`

### 4. Production Build & Start
```bash
npm run build
npm run start
```
In production, Express serves both the REST API (`/api/*`) and the built React SPA from `client/dist`.

## REST API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | API and live MySQL connection health check |
| `GET` | `/api/site-data` | Complete company, services, AMC, stats, directors, FAQs, jobs payload |
| `GET` | `/api/services` | Core services, HVAC scope items, and AMC/CAMC plans |
| `GET` | `/api/directors` | Company directors & profiles |
| `GET` | `/api/testimonials` | Client reviews |
| `GET` | `/api/faqs` | Frequently asked questions |
| `GET` | `/api/careers` | Job openings, benefits, and email application subjects |
| `GET` | `/api/projects` | Spaces served and client reviews |
| `GET` | `/api/weather/current?lat=&lon=` | Optional ambient weather readout for the hero cooling dial |
| `POST` | `/api/enquiries` | Validate & save a quote enquiry into `quote_enquiries` (MySQL) |
| `GET` | `/api/enquiries` | List quote enquiries (protected if `ADMIN_TOKEN` is set) |
| `PATCH` | `/api/enquiries/:id/status` | Update enquiry status (`new`, `contacted`, `quoted`, `closed`) |
| `POST` | `/api/applications` | Validate & save a career application into `career_applications` (MySQL) |
| `GET` | `/api/applications` | List career applications (protected if `ADMIN_TOKEN` is set) |
| `PATCH` | `/api/applications/:id/status` | Update application status (`received`, `shortlisted`, `interviewing`, `closed`) |

## Cloudflare Workers + D1 Deployment

This repository also includes an edge-ready Worker ([`worker/index.ts`](worker/index.ts)) and D1 (SQLite) schema ([`database/d1-schema.sql`](database/d1-schema.sql)) so the React SPA, live weather endpoint, quote enquiries, and career applications can run directly on Cloudflare Workers + D1 while keeping the Express + MySQL backend intact for local/VPS hosting.

- **D1 Database:** `klyvanta-hvac-db` (ID: `22269d1a-ff48-4061-bc7f-e609e047ff45`, region `APAC`)
- **Static Assets:** `client/dist` served via Workers Static Assets (`ASSETS` binding with `single-page-application` fallback)
- **API Routes:** `/api/*` routed to `worker/index.ts` backed by D1 (`quote_enquiries`, `career_applications`)

## Pages Included
- `/` — Home (hero slider with cooling dial, cooling systems showcase, about & pillars, services grid, animated stats, why choose us, 4-step process, AMC & CAMC, spaces served, client reviews, FAQ, quote form)
- `/about` — Company story, motto, mission/approach/promise, and all 4 directors (`/about#team`)
- `/services` — Filterable 9 services grid, service detail modal, HVAC scope, AMC & CAMC plans, FAQ accordion (`/services#faq`)
- `/strength` — Count-up stats, why choose Klyvanta, 4-step process timeline (`/strength#process`)
- `/projects` — 8 spaces served, system showcase, and real client reviews
- `/careers` — 3 job openings, benefits, email instructions, and online application modal
- `/contact` — Full office details, 3 phone numbers, email, working hours, WhatsApp shortcut, validated quote form
- `/admin` — Staff Portal showing live MySQL health and tables for managing quote enquiries & career applications
