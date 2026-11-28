# Sahan Sadaruwan: Portfolio

A motion-heavy personal portfolio built with **React + Vite**, animated with **GSAP**
(ScrollTrigger, SplitText), smooth-scrolled with **Lenis**, and using **Lucide** and **React Icons** for icons.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
```

## Edit personal details

Everything personal lives in **`src/data/site.js`**:

- name, role, intro and about text
- **email / phone**: replace `hello@example.com`
- **social links**: paste the real URLs (leave `''` to hide one)
- **showreel**: a YouTube/Vimeo link, or put `showreel.mp4` in `public/` and use `'/showreel.mp4'`
- stats, services, software tiles and process steps

The photo is `public/img/sahan.jpeg`. Replace it with a higher-resolution photo
using the same file name for a sharper hero.

## Add a project

1. Create a folder: `public/projects/my-project/`
2. Drop the images in it, e.g. `cover.jpg`, `01.jpg`, `02.jpg` (landscape around 1600px wide works best)
3. Open **`src/data/projects.js`** and add an entry:

```js
{
  slug: 'my-project',
  title: 'My Project',
  category: 'Branding',            // Branding | Web Design | Motion | Video | Print
  year: '2026',
  client: 'Client name',
  tools: ['Ai', 'Ps'],
  summary: 'One-line description',
  description: 'The longer story shown when the project is opened.',
  cover: '/projects/my-project/cover.jpg',
  gallery: ['/projects/my-project/01.jpg', '/projects/my-project/02.jpg'],
  video: '',                       // optional YouTube / Vimeo / mp4
  link: '',                        // optional Behance / live site
  featured: true,                  // true = big horizontal "Selected Work" strip
},
```

Projects without a `cover` get generated poster artwork, so the site always looks finished.
**The six projects currently in the file are samples. Replace them with real work.**

## Deploy to Vercel (free)

**Option A: GitHub (recommended, auto-deploys on every push)**
1. Push this `site` folder to a GitHub repository.
2. Go to <https://vercel.com/new>, import the repository.
3. Vercel detects Vite automatically. If the repo root is the parent folder, set **Root Directory** to `site`.
4. Click **Deploy**. Every new `git push` re-deploys.

**Option B: CLI**
```bash
npm i -g vercel
vercel          # first deploy (preview)
vercel --prod   # production
```

Netlify and Cloudflare Pages work too: build command `npm run build`, output folder `dist`.
