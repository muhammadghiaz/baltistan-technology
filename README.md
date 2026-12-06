# Baltistan Technology – Website

Next.js (App Router) + TypeScript + Tailwind CSS + Supabase, ready for Vercel.

**Pages:** Home · Services (+ 6 service pages) · Projects · About · Contact (inquiry form → Supabase)

## 1. Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the values (see section 3)
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
```

## 2. Supabase setup (inquiries)

1. Create a Supabase project (or choose an existing one dedicated to this website).
2. Open **SQL Editor**, paste the contents of [`supabase/schema.sql`](supabase/schema.sql) and run it.
   It creates `public.inquiries` with input constraints and **Row Level Security**:
   the public key may only `INSERT`; it cannot read, update or delete anything.
3. Read inquiries in **Table Editor → inquiries** (dashboard access bypasses RLS).
4. Copy **Project URL** and the **anon / publishable key** from *Project Settings → API*.
   Never use the `service_role` key in this project.

## 3. Environment variables

| Name | Where | Purpose |
|---|---|---|
| `SUPABASE_URL` | server only | Supabase project URL |
| `SUPABASE_ANON_KEY` | server only | anon / publishable key (insert-only through RLS) |
| `NEXT_PUBLIC_SITE_URL` | build + client | Public URL for canonical links, sitemap, SEO |

Local: put them in `.env.local` (git-ignored). Vercel: *Project → Settings → Environment Variables*
(add for Production, Preview and Development), then redeploy.

## 4. Deploy to Vercel

1. Push this project to GitHub.
2. In Vercel: **Add New → Project → Import** the repository. Framework is detected as Next.js
   (`vercel.json` is included with security headers).
3. Add the three environment variables above and click **Deploy**.
4. After the first deploy, set `NEXT_PUBLIC_SITE_URL` to the final URL (or custom domain) and redeploy.

## 5. Editing content

- Services text: `lib/services.ts`
- Projects list: `lib/projects.ts` (empty = "showcase being prepared" message)
- Contact links (WhatsApp, LinkedIn) and nav: `lib/site.ts`
- Card background art: `components/Scenes.tsx` (lightweight SVG). To use real photos, add images to
  `public/images/` and use them in `components/ServiceCard.tsx` and `components/Hero.tsx`.

## How inquiries are protected

Form → `POST /api/inquiries` (server-side validation, honeypot field, per-IP rate limit) → Supabase insert
with the anon key. RLS allows insert only; table constraints re-validate lengths and the service list.
