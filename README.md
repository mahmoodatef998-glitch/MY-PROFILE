# ATEF SYSTEMS — Mahmoud Atef Portfolio

Premium digital transformation portfolio and admin CMS for **Mahmoud Atef**.

Company-profile brand experience for websites, CRM, ERP, AI automation, and marketing systems.

**Live (after merge / correct Vercel branch):** connect Production Branch to `main`

---

## About

| | |
| --- | --- |
| **Name** | Mahmoud Atef |
| **Brand** | ATEF SYSTEMS |
| **Role** | Digital Transformation Consultant · Website & CRM Developer · ERP Solutions Consultant · Marketing Strategist |
| **Location** | United Arab Emirates |
| **Positioning** | I don't build websites. I build business systems. |

---

## Stack

- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS v4, Framer Motion
- **Backend:** Next.js API Routes, Prisma 7, SQLite (local)
- **Auth:** JWT admin sessions (`jose` + `bcryptjs`)
- **CMS:** Full admin panel for content + media library

---

## Quick start

```bash
npm install
cp .env.example .env
npx prisma migrate deploy
npm run db:seed
npm run dev
```

Open: [http://localhost:3000](http://localhost:3000)

### Admin CMS

| | |
| --- | --- |
| URL | `/admin/login` |
| Email | `admin@mahmoudatef.com` |
| Password | `admin123` |

Change the admin password before any public deployment.

---

## Environment

```env
DATABASE_URL="file:./prisma/dev.db"
AUTH_SECRET="change-me-in-production"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

---

## Scripts

```bash
npm run dev          # local development
npm run build        # production build
npm run start        # production server
npm run lint         # ESLint
npm run db:seed      # seed demo content + admin user
npm run db:migrate   # prisma migrate dev
npm run db:generate  # prisma generate
```

---

## Site map

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/services` | Services |
| `/projects` | Projects |
| `/projects/[slug]` | Project details (gallery / videos / PDFs) |
| `/case-studies` | Case studies |
| `/tech-stack` | Tech stack |
| `/clients` | Clients |
| `/testimonials` | Testimonials |
| `/process` | Process |
| `/blog` | Insights |
| `/contact` | Contact |
| `/admin` | CMS dashboard |

---

## Deploy on Vercel

1. Merge this project into **`main`** (Production Branch must be `main`).
2. In Vercel → Project Settings → Environment Variables, add:
   - `AUTH_SECRET`
   - `NEXT_PUBLIC_SITE_URL` (your Vercel domain)
   - `DATABASE_URL` (see note below)
3. Redeploy.

### Important database note

SQLite + `better-sqlite3` works locally, but **is not reliable on Vercel Serverless**.

For production on Vercel, use a hosted database (Neon / Supabase / Turso) and update Prisma accordingly.  
Alternatively host on Railway / a VPS where the filesystem is persistent.

---

## CMS capabilities

- Projects, case studies, services, clients, testimonials, blog
- Technologies, skills, experience, certificates
- Media library: images, videos, PDF, Word, PowerPoint
- Settings, SEO fields, contact messages, analytics placeholder

---

## License

Private portfolio project for Mahmoud Atef.
