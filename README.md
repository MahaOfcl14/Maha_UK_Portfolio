# Mahalakshmi Manohar — Portfolio

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Three.js / React Three Fiber / Drei, Motion, Lucide.

## Run it locally

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

## Edit it

| I want to… | Do this |
|---|---|
| Add my resume | Save it as `public/resume.pdf` and rebuild. All "Request Resume" buttons become "Download Resume". |
| Add my internships | Fill in the `internships` list in `src/data/content.ts` (there's an example above it). |
| Change any text, number or link | `src/data/content.ts` |
| Add the Job Portal repo link | Make the repo public, then add `github:` to that project in `src/data/content.ts`. |
| Hide the visa note | Set `showVisaNote: false` in `src/data/content.ts`. |
| Change colours | The `@theme` block at the top of `src/app/globals.css`. |

## Deploy to Vercel

1. Create a new GitHub repository (for example `portfolio`) and push this folder:
   ```bash
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/MahaOfcl14/portfolio.git
   git push -u origin main
   ```
2. Go to https://vercel.com/new, sign in with GitHub and import the repository.
3. Vercel detects Next.js. Leave every setting as it is and click **Deploy**.
4. Every push to `main` now redeploys the site.

### Optional environment variables (Vercel → Project → Settings → Environment Variables)

- `NEXT_PUBLIC_SITE_URL` — your final URL, e.g. `https://mahalakshmi.dev`. Only needed for a custom domain (used in SEO tags and the sitemap).
- `NEXT_PUBLIC_FORM_ENDPOINT` — a form endpoint such as `https://formspree.io/f/xxxxxxx`. With it, the contact form sends messages directly. Without it, the form opens the visitor's email app with the message filled in.

Redeploy after changing either.

## Structure

```
src/
  app/                  layout, page, SEO files, global styles
  components/hero/      3D scene (lazy-loaded) and WebGL fallback
  components/sections/  one file per section of the page
  components/ui/        nav, project previews, tilt, counters, form
  data/content.ts       all site content
  lib/                  resume detection, site URL
```
