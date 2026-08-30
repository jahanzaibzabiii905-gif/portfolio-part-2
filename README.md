# Portfolio — Jahanzaib

Full-stack + AI/Cybersecurity personal portfolio. Built with Next.js 15 (App
Router), TypeScript, Tailwind CSS, and Framer Motion. Deploys to Vercel.

## 1. Local setup

```bash
npm install
cp .env.example .env.local   # then fill in the values, see section 4
npm run dev
```

Open http://localhost:3000

## 2. Content you need to personalize before launch

Every placeholder is marked `// TODO` in the code. The main ones:

| File | What to change |
|---|---|
| `app/layout.tsx` | `SITE_URL`, `SITE_NAME`, author name, OG description |
| `data/projects.ts` | Replace all 3 placeholder projects with real ones |
| `data/skills.ts` | Adjust skill names/levels |
| `data/experience.ts` | Real education/experience timeline + certifications |
| `components/sections/Hero.tsx` | Bio paragraph |
| `components/sections/About.tsx` | Bio paragraphs + quick facts |
| `components/layout/Footer.tsx` | GitHub/LinkedIn/email links |
| `public/resume.pdf` | Add your actual resume file (currently missing — the Hero's download button will 404 until you add it) |

## 3. Canva assets checklist

Create these in Canva and export, then drop them into `public/images/`
(replacing the placeholder `.svg` gradient files referenced in the code):

| Asset | Size | Used in |
|---|---|---|
| Profile photo | 800×800px | `public/images/profile.svg` → replace with `profile.jpg` and update the `src` in `components/sections/About.tsx` |
| Project screenshots/mockups (one per project) | 1200×800px | `public/images/projects/` → update `image` field in `data/projects.ts` |
| OG / social share image | 1200×630px | `public/images/og-image.png` (referenced in `app/layout.tsx`) |
| Favicon | 512×512px (exported as `.ico`) | `public/favicon.ico` |

## 4. Contact form setup (Resend)

The contact form sends email via [Resend](https://resend.com).

1. Create a free Resend account.
2. Generate an API key.
3. For quick testing you can send from `onboarding@resend.dev` (already set as
   the `from` address in `app/api/contact/route.ts`). For production, verify
   your own domain in Resend and update the `from` address.
4. Add to `.env.local` (local) and to Vercel's environment variables
   (production — see section 6):
   ```
   RESEND_API_KEY=your_key_here
   CONTACT_EMAIL=you@example.com
   ```

## 5. Push to GitHub

```bash
cd portfolio
git init
git add .
git commit -m "Initial commit: portfolio site"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

`.env.local` is already excluded via `.gitignore` — your API key will never
be committed. Only `.env.example` (no real secrets) goes to GitHub.

## 6. Deploy to Vercel

**Option A — Vercel dashboard (recommended for first deploy):**
1. Go to https://vercel.com/new
2. Import the GitHub repo you just pushed.
3. Framework preset: Vercel auto-detects **Next.js** — no config needed.
4. Under **Environment Variables**, add:
   - `RESEND_API_KEY`
   - `CONTACT_EMAIL`
5. Click **Deploy**.

**Option B — Vercel CLI:**
```bash
npm i -g vercel
vercel login
vercel        # first deploy, follow prompts
vercel --prod # promote to production
```

After the first deploy, go to your Vercel project → **Settings → Environment
Variables** and confirm `RESEND_API_KEY` and `CONTACT_EMAIL` are set for the
**Production** environment (the CLI flow sometimes only sets them for
Preview/Development unless you select all environments).

## 7. Post-deploy checklist

- [ ] Visit the live URL — confirm homepage, all sections, and each project
      detail page load
- [ ] Test the contact form on the live site (not just localhost)
- [ ] Update `SITE_URL` in `app/layout.tsx`, `app/sitemap.ts`, and
      `app/robots.ts` to match your real Vercel URL (or custom domain), then
      redeploy
- [ ] Run your live URL through https://pagespeed.web.dev for a performance
      check
- [ ] Submit your sitemap (`your-domain.com/sitemap.xml`) to Google Search
      Console

## 8. Verified locally

This project was built and tested in a sandboxed environment before being
handed off:
- `npm run build` — compiled successfully, typechecked, and statically
  generated all routes with zero errors
- `npx eslint .` — zero warnings/errors
- Note: Google Fonts couldn't be fetched inside the sandbox (network
  restricted to package registries only), so the font-loading step itself
  was verified with fonts temporarily stubbed out. This will resolve
  automatically on Vercel, which has open internet access. If `next build`
  ever fails specifically on font fetching in your own environment, check
  your network connection first — it's not a code issue.

## Project structure

```
app/                    Routes (App Router)
  layout.tsx            Root layout, fonts, global SEO metadata
  page.tsx              Homepage — assembles all sections
  globals.css           Tailwind layers, base styles, focus states
  projects/[slug]/      Dynamic project case-study pages
  api/contact/          Contact form email endpoint
  sitemap.ts            Dynamic sitemap.xml
  robots.ts             robots.txt
  not-found.tsx         Custom 404
components/
  layout/                Navbar, Footer
  sections/               Hero, About, Skills, Projects, Experience, Certifications, Contact
  ui/                    Reusable Button, SectionHeading, ProjectCard
data/                   All editable content (projects, skills, timeline)
lib/utils.ts            Small shared helpers
public/images/          Static assets (Canva exports go here)
```
