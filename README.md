# Kingdom 2902 — Alliance site

Static front-end for a Rise of Kingdoms alliance: news, MGE, creators, donations, and admin tools.

## Stack

- **Vite** + **React** + **TypeScript** + **Tailwind CSS**
- **Supabase** (PostgreSQL, anon client in the browser)
- **Netlify** — see `netlify.toml` and `public/_redirects`

## Local setup

```bash
npm install
cp .env.example .env
# Fill VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY (and optional keys from .env.example)
npm run dev
```

## Supabase

SQL migrations live in `supabase/migrations/`. Apply them to your Supabase project (CLI or SQL Editor) before relying on MGE / announcements features.

## Publish to GitHub

1. Create a **new empty repository** on GitHub (no README/license if you already have commits here).
2. In this folder, set your real author (optional, once per machine):  
   `git config --global user.name "Your Name"` and `git config --global user.email "you@example.com"`
3. Add the remote and push:

```bash
git remote add origin https://github.com/integritydevhouse/kingdom2902.git
git push -u origin main
```

If GitHub shows `gh repo create` flow, you can also use the GitHub Desktop app or the **GitHub → Import** wizard after this repo exists locally.

## Deploy (Netlify)

Set the same `VITE_*` variables in **Site settings → Environment variables**, then connect the repo and deploy. Build is `npm run build`, output folder `dist`.

---

Not affiliated with Lilith Games.
