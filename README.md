# StrategyShelf

A hand-sketched, blueprint-styled trading strategy library. Vite + React + Tailwind + lucide-react. Zero backend — bookmarks persist to `localStorage`.

50 volumes across 4 shelves:
- **Vol. I — Foundation** (10, free, gold-leaf seal)
- **Vol. II — Order Flow** (14, premium, pencil shading + padlock)
- **Vol. III — Macro Edge** (14, premium, cross-hatched)
- **Vol. IV — Masterclass** (12, premium, charcoal)

## Run locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

**Option A — CLI (fastest):**
```bash
npm i -g vercel
vercel login
vercel --prod
```
Answer the prompts (link to new project, accept defaults — `vercel.json` already tells it this is a Vite app with `dist` as the output).

**Option B — GitHub import:**
```bash
git init
git add .
git commit -m "StrategyShelf"
gh repo create strategyshelf --public --source=. --push
# or push manually to a repo you create on github.com
```
Then in the Vercel dashboard: **New Project → Import** your repo → it auto-detects Vite → **Deploy**.

**Option C — Drag and drop:**
```bash
npm run build
```
Go to vercel.com/new, drag the generated `dist/` folder onto the page.
