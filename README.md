# ATEF SYSTEMS — Mahmoud Atef Portfolio

Premium digital transformation portfolio + admin CMS for **Mahmoud Atef**.

No external database required. Content is stored in `data/content.json`.

---

## About

| | |
| --- | --- |
| **Name** | Mahmoud Atef |
| **Brand** | ATEF SYSTEMS |
| **Role** | Digital Transformation Consultant |
| **Location** | United Arab Emirates |

---

## Stack

- Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion
- JSON content store (`data/content.json`) — works on Vercel without a database
- JWT admin auth (`jose` + `bcryptjs`)

---

## Quick start

```bash
npm install
cp .env.example .env
npm run dev
```

Open: [http://localhost:3000](http://localhost:3000)

### Admin CMS

| | |
| --- | --- |
| URL | `/admin/login` |
| Email | `admin@mahmoudatef.com` |
| Password | `admin123` |

---

## Vercel environment variables

Only these are required:

```env
AUTH_SECRET=your-long-random-secret
NEXT_PUBLIC_SITE_URL=https://your-project.vercel.app
```

No `DATABASE_URL` needed.

---

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

---

## Site map

`/`, `/about`, `/services`, `/projects`, `/case-studies`, `/tech-stack`, `/clients`, `/testimonials`, `/process`, `/blog`, `/contact`, `/admin`

---

## Notes

- Public site content ships inside `data/content.json`.
- Admin edits persist locally. On Vercel, the filesystem is read-only so content edits may not persist after redeploy — use local CMS or connect a real DB later if you need production editing.
- Change the default admin password before sharing the site publicly.
