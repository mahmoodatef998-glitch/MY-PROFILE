# Mahmoud Atef — Digital Transformation Portfolio

Premium company-profile portfolio and CMS for **Mahmoud Atef**, Digital Transformation Consultant based in the UAE.

Built to feel like a digital systems firm — not a freelancer page.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4 + Framer Motion
- Prisma 7 + SQLite
- JWT admin auth (jose + bcryptjs)

## Quick start

```bash
npm install
cp .env.example .env
npx prisma migrate deploy
npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Admin CMS

- URL: `/admin/login`
- Email: `admin@mahmoudatef.com`
- Password: `admin123`

Manage projects, case studies, services, clients, testimonials, blog, media library, certificates, skills, experience, settings, SEO, and contact messages.

## Site structure

| Route | Purpose |
| --- | --- |
| `/` | Home / brand / featured work |
| `/about` | Biography, timeline, values |
| `/services` | Websites, CRM, ERP, Marketing, AI |
| `/projects` | Portfolio with media-rich detail pages |
| `/case-studies` | Business impact narratives |
| `/tech-stack` | Frontend, backend, cloud, AI |
| `/clients` | Client logos |
| `/testimonials` | Social proof |
| `/process` | Delivery methodology |
| `/blog` | Insights |
| `/contact` | Consultation booking |

## Environment

```env
DATABASE_URL="file:./prisma/dev.db"
AUTH_SECRET="change-me-in-production"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

## Scripts

```bash
npm run dev          # development server
npm run build        # production build
npm run start        # production server
npm run db:seed      # seed demo content + admin user
npm run db:migrate   # prisma migrate dev
npm run db:generate  # prisma generate
```

## Notes

- Project pages support unlimited gallery images, videos, and PDF attachments via the CMS.
- Media uploads are stored in `public/uploads/`.
- Change the default admin password before deploying.
