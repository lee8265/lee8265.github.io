# 🚀 Deploy guide — get your portfolio live

Two ways: **GitHub Pages** (your stated goal, free, at `lee8265.github.io`) and **Netlify/Vercel** (fastest backup). Do GitHub Pages first — it's on your CV as a skill.

---

## Option A — GitHub Pages (recommended, ~10 minutes)

You need: Git + a GitHub account (you have `github.com/lee8265` ✅).

### 1. Create the repository

Two choices for the URL:

| Repo name | Site URL | Best for |
|---|---|---|
| `lee8265.github.io` | `https://lee8265.github.io` | Your **main** site (clean URL) ← use this |
| `portfolio` | `https://lee8265.github.io/portfolio` | If you want to keep other projects at the root |

**Recommended:** go to [github.com/new](https://github.com/new), name it **`lee8265.github.io`**, keep it **Public**, create it (no README needed — we're pushing existing code).

### 2. Push your code

Open a terminal in this project folder (`portfolio/`) and run:

```bash
git init
git add .
git commit -m "Portfolio: Siphelele Khumalo — React + Vite"
git branch -M main
git remote add origin https://github.com/lee8265/lee8265.github.io.git
git push -u origin main
```

(Git will ask for your GitHub username and a **Personal Access Token** as the password — create one at [github.com/settings/tokens](https://github.com/settings/tokens) with `repo` scope, or use the GitHub CLI / SSH if you already have them set up.)

### 3. Enable GitHub Pages

1. Open your repo on GitHub → **Settings** → **Pages** (left sidebar)
2. Under **Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **`main`**, folder: **`/ (root)`**
3. Click **Save**
4. Wait ~1 minute, refresh, and you'll see the live URL at the top:  
   **`https://lee8265.github.io`** 🎉

> Why this works with no config: `vite.config.js` uses `base: './'`, so all asset paths are relative. It works at the domain root, in a sub-folder, anywhere.

### 4. Update after every change

```bash
git add .
git commit -m "Update: describe what changed"
git push
```

Pages rebuilds automatically (~1 minute).

### Optional: custom domain later (e.g. `siphelele.co.za`)
1. Buy the domain (Afrihost, Domains.co.za, Namecheap or Porkbun — around R80–120/yr)
2. GitHub repo → Settings → Pages → **Custom domain** → enter it
3. At your registrar, add these DNS records:
   ```
   A     @      185.199.108.153
   A     @      185.199.109.153
   CNAME www    lee8265.github.io
   ```
4. Tick **Enforce HTTPS** once the certificate provisions

---

## Option B — Netlify (fastest, 3 minutes)

**B1 — Drag & drop (no Git):**
1. Run `npm run build` → creates `dist/`
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
3. Drag the `dist` folder onto the page
4. You get an instant live URL like `random-name.netlify.app` (rename it in Site settings → Site details)

**B2 — Git connect (auto-deploy on push):**
1. Push to GitHub as in Option A steps 1–2
2. [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project** → pick GitHub → pick your repo
3. Build command: `npm run build` · Publish directory: `dist` → Deploy

## Option C — Vercel (also 3 minutes)

1. Push to GitHub (Option A, steps 1–2)
2. [vercel.com/new](https://vercel.com/new) → import the repo
3. Framework preset auto-detects **Vite** → click **Deploy**
4. Live at `portfolio-xxxx.vercel.app`

---

## Checklist before you share the link

- [ ] `src/data.js` — all text sounds like you
- [ ] CV download opens the right PDF (top-right button + hero)
- [ ] Tested on your phone (hamburger menu works)
- [ ] Link added to CV, LinkedIn, GitHub bio
- [ ] Unistay section says what you want it to say
