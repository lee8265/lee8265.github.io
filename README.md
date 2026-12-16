# Siphelele Khumalo — Portfolio 🌐

Personal portfolio website. Dark, modern, developer-focused. Built with **React + Vite**, zero UI dependencies, fully responsive.

**Sections:** Hero · About · Skills · **Unistay (featured, in development)** · Projects (Smart Events, Kota Ordering, Connect Hub) · Experience & Education timeline · Contact · CV download

## Quick start

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
```

## Project structure

```
portfolio/
├── index.html              # meta tags, fonts, SEO/OG tags
├── public/
│   ├── favicon.svg         # SK monogram
│   └── Siphelele-Khumalo-CV.pdf   # downloadable CV
├── src/
│   ├── data.js             # ← ALL content lives here (edit this to update the site)
│   ├── App.jsx             # page composition + scroll-reveal
│   ├── index.css           # all styling (design tokens at the top)
│   └── components/         # Navbar, Hero, About, Skills, Projects,
│                           # Experience, Contact, Footer, SectionHead
└── vite.config.js          # base:'./' → deploys anywhere
```

## ✏️ Editing your content

Open **`src/data.js`** — everything is there:

- `profile` — name, contact details, intro text
- `about` — paragraphs, facts, stats
- `skillGroups` — skills grouped by category
- `featuredProject` — **Unistay** copy, features, tech stack
- `projects` — Smart Events, Kota Ordering, Connect Hub
- `timeline` — work + education entries

## 🚀 Deploy (3-day launch plan)

### Day 1 — Review & personalize (1–2 hrs)
- [ ] Read every line in `src/data.js`, fix anything that doesn't sound like you
- [ ] If Unistay's stack differs (e.g. you use MongoDB, or Django), update `featuredProject.tech`
- [ ] When Unistay gets a repo or live URL, add links in `featuredProject`
- [ ] Run `npm run dev` and check it on your phone too

### Day 2 — Go live on GitHub Pages (free)
See **DEPLOY.md** for the exact commands. Summary:
1. Create repo `lee8265.github.io` (special name = your site is `https://lee8265.github.io`)
2. Push this folder, enable Pages in Settings → Pages → Branch: `main` / `(root)`
3. Site is live at `https://lee8265.github.io` in ~1 minute

### Day 3 — Polish & share
- [ ] Put the URL on your CV, LinkedIn (Featured section) and GitHub bio
- [ ] Share with2–3 people, fix anything they find confusing
- [ ] Optional: buy a cheap `.co.za` domain and point it at GitHub Pages/Netlify

**Alternative (5-minute) deploy:** drag the built `dist/` folder onto [netlify.com/drop](https://app.netlify.com/drop) — no account needed to start.

## Deploy options compared

| Where | URL | Cost | Effort |
|---|---|---|---|
| GitHub Pages | `lee8265.github.io` | Free | Push + 2 clicks |
| Netlify | `your-site.netlify.app` | Free | Drag `dist/` or Git connect |
| Vercel | `your-site.vercel.app` | Free | Import repo, done |
| Custom domain | `siphelele.co.za` | ~R100/yr | DNS settings |

## Tech

- React 18 + Vite 6
- Plain CSS (no Tailwind/UI kit) — fast, no lock-in
- `base: './'` in `vite.config.js` → works on any host, any sub-path
- IntersectionObserver scroll-reveal, `prefers-reduced-motion` respected
