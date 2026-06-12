# NinjaKing Games — Studio Website

The official website for **NinjaKing Games** (ninjakinggames.com), built with [Next.js](https://nextjs.org) (App Router, TypeScript) and [Tailwind CSS v4](https://tailwindcss.com).

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

| Script          | Purpose                    |
| --------------- | -------------------------- |
| `npm run build` | Production build           |
| `npm run start` | Serve the production build |
| `npm run lint`  | Run ESLint                 |

## Editing content

All site copy that changes regularly lives in `src/lib` — you rarely need to touch components:

- **`src/lib/site.ts`** — studio name, tagline, contact emails, and social profile URLs.
- **`src/lib/games.ts`** — the game catalog. Each entry drives the home page showcase and the Games page. Update titles, descriptions, features, platforms, store links, and `status` (`"released"` or `"in-development"`).
- **`public/games/`** — key art images referenced by `games.ts`. The current SVGs are placeholders; replace them with real key art (1200×675 or similar 16:9) and update the `image` paths.

## Structure

```
src/
  app/            Pages: home, /games, /about, /contact (+ 404, sitemap, robots)
  components/     Header, Footer, GameShowcase, ContactForm, etc.
  lib/            Site config and game data
public/
  games/          Game key art
  __forms.html    Static form definition for Netlify Forms detection
```

## Deploying to Netlify

The site is configured for Netlify via `netlify.toml` (Next.js runtime plugin). Connect the repo in the Netlify dashboard and it will build with `npm run build` automatically.

### Contact form

The business contact form uses **Netlify Forms**:

- `public/__forms.html` contains the hidden static form Netlify scans at build time.
- `src/components/ContactForm.tsx` POSTs submissions to it.
- If you add or rename form fields, update **both** files.
- Submissions appear under **Forms** in the Netlify dashboard — enable email notifications there to get inquiries forwarded.

> Note: form submissions only work on the live Netlify deploy. Locally, the form shows an error state with a direct-email fallback.

## Prototype sharing via GitHub Pages

The `github-pages-ver` branch deploys a static export to GitHub Pages through `.github/workflows/github-pages.yml`. To use it:

1. Push the branch to GitHub.
2. In the repo settings, set **Pages → Source** to **GitHub Actions**.
3. Every push to `github-pages-ver` redeploys; the site is served at `https://<user>.github.io/<repo-name>/`.

The workflow sets `GITHUB_PAGES=true` (enables `output: "export"`) and `NEXT_PUBLIC_BASE_PATH` (the repo-name URL prefix). Asset URLs go through `src/lib/assets.ts` so they respect the prefix — use `assetPath()` for anything referenced from `public/`.

> The contact form does not work on GitHub Pages (no Netlify backend) — it shows the direct-email fallback instead. Netlify production deploys are unaffected by any of this config.
