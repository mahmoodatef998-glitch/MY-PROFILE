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
# generate a real secret and put it in .env as AUTH_SECRET
openssl rand -base64 32
npm run dev
```

Open: [http://localhost:3000](http://localhost:3000)

### Admin CMS

| | |
| --- | --- |
| URL | `/admin/login` |
| Email | `admin@mahmoudatef.com` |
| Password | set your own — see below |

There's no password-reset UI, so set/change the admin password from the terminal:

```bash
npm run admin:set-password -- "your-new-password"
```

This updates `data/content.json` directly. Commit that file afterwards so the new
password ships with your next deploy.

---

## How to edit content (no database)

This project intentionally has **no database**. All content lives in
`data/content.json` and ships as part of the git repo / deployment.

Workflow to update content (projects, services, blog posts, etc.):

1. Run `npm run dev` locally and log into `/admin`.
2. Make your edits — they're written straight to `data/content.json`.
3. Commit and push `data/content.json`.
4. Deploy (e.g. Vercel redeploys automatically on push).

Editing content directly in a **deployed** environment (e.g. the live Vercel
admin panel) will not persist — serverless filesystems are read-only /
ephemeral there. Always edit locally, then commit + redeploy.

---

## Environment variables

Only these are required:

```env
AUTH_SECRET=your-long-random-secret   # required in production — generate with: openssl rand -base64 32
NEXT_PUBLIC_SITE_URL=https://your-project.vercel.app
```

The app refuses to start in production without a real `AUTH_SECRET`.

---

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run admin:set-password -- "new-password"
```

---

## Site map

`/`, `/about`, `/services`, `/projects`, `/case-studies`, `/tech-stack`, `/clients`, `/testimonials`, `/process`, `/blog`, `/contact`, `/admin`
