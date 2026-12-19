# Om Patil — Portfolio

Antigravity-inspired particle-sphere portfolio with full feature parity to the reference
portfolio (see `../your_files/portfolio-spec/` reports): 8 pages, project / achievement /
certificate case studies, filters, live GitHub stats, single Resume modal, dual-submit
contact form, visitor counter + log, and an admin dashboard.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to out/ (deployable anywhere)
```

## Deploy (Vercel — recommended)
1. Push this folder to a GitHub repo (e.g. `ompatil0007/portfolio`) or drag `out/` into Vercel/Netlify.
2. In Vercel: **Add New Project → Import** the repo. Framework preset: Next.js. Deploy.
3. Optional custom domain in Vercel → Settings → Domains.

## Go fully live with Supabase (visitor log + inbox across devices)
Until this is done the site runs in **local mode**: visitors, messages and admin edits
persist in the visitor's/admin's browser, so every feature works for demo purposes.
1. Create a Supabase project (e.g. `om-portfolio`) in your existing org.
2. SQL Editor → run `supabase/schema.sql`.
3. Project Settings → API: copy Project URL + anon key into Vercel env vars
   `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (see `.env.example`), redeploy.
4. Create your admin user in Supabase Auth for production-grade admin security.

## Admin
Visit `/admin`. First visit: create your admin password (min. 8 chars, stored hashed).
Dashboard: overview stats, message inbox (search/reply/read/delete/CSV), visitor log
(CSV export), content lists, certificate CSV bulk import, settings/TODO checklist.

## Edit content
All seed content lives in `lib/data.js` (profile, projects, skills, achievements,
certificates, education, experience, coding profiles). Items marked `TODO_OM`:
semester SGPA values (chart auto-activates),
certificate images + verify URLs, remaining Coursera records (Admin CSV import).

## Design
- Giant sparse particle-dash sphere (canvas, manual 3D projection): slow auto-rotation,
  cursor-biased tilt, local cursor shimmer + glow (dark theme), scroll morphs
  sphere → orbit rings → dot grid → wave → starfield.
- Light theme default (Antigravity-like), dark glow theme toggle, persisted.
- Typing headline with spectrum caret, pill buttons, giant rounded panels,
  giant footer wordmark, scroll-progress spectrum hairline.
- Accessibility: skip link, aria-pressed filters, Esc-closable dialogs,
  reduced-motion support, semantic landmarks.
