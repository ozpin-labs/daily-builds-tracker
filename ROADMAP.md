# Daily Builds - Roadmap & Setup Plan

## 🎯 Phase 1: Foundation (Day 1-2) ✅ DONE
- [x] Database schema
- [x] Web scraper
- [x] Cron automation
- [x] Management CLI
- [x] First 4 ideas scraped

## 🚀 Phase 2: GitHub & Deployment (Day 2-3)

### GitHub Organization Structure

**Organization:** `ozpin-labs` (or `mythic-builds`, `daily-hacks`)

**Repositories:**
```
ozpin-labs/
├── daily-builds-tracker     # This system (scraper, DB, tools)
├── portfolio                 # Showcase site (auto-updated)
├── 2026-02-18-project-1      # Individual builds
├── 2026-02-18-project-2
├── 2026-02-19-project-1
└── ...
```

**Naming Convention:**
- `YYYY-MM-DD-<short-name>` for builds
- Keeps them chronological and organized

### Deployment Options

**For Static Sites / Frontends:**
1. **Vercel** (Recommended)
   - Free tier: unlimited deploys
   - Auto-deploy from GitHub
   - Custom domains
   - Edge functions
   - Best for: Next.js, React, Vue, static sites

2. **Netlify**
   - Similar to Vercel
   - Great for JAMstack
   - Built-in forms, auth
   - Best for: Static sites, serverless functions

**For Full-Stack Apps:**
3. **Railway**
   - Free tier: $5/month credit
   - Postgres, Redis included
   - Deploy from GitHub
   - Best for: Node.js, Python, databases

4. **Render**
   - Free tier for web services
   - Postgres, Redis available
   - Auto-deploy from GitHub
   - Best for: APIs, full-stack apps

**For Demos Only:**
5. **GitHub Pages**
   - Completely free
   - Static sites only
   - Perfect for simple demos
   - URL: `ozpin-labs.github.io/project-name`

### Recommended Setup

**For most 4-12h builds:**
- **Code:** GitHub (ozpin-labs org)
- **Deploy:** Vercel (frontend) + Railway (backend if needed)
- **Database:** Supabase (free Postgres) or Railway
- **Domain:** `<project>.ozpin.dev` or similar

**Automation:**
- GitHub Actions: Auto-deploy on push
- README generator: Auto-create from template
- Portfolio updater: Add new project automatically

## 📊 Phase 3: Dashboard (After 2 Days)

### Dashboard Features

**Overview Page:**
- Total projects built
- Success rate
- Average build time
- Most popular categories
- Complexity distribution

**Project Gallery:**
- Cards with screenshots
- Live demo links
- GitHub repos
- Build date + time taken
- Tech stack tags

**Analytics:**
- Projects per week/month
- Category breakdown chart
- Complexity vs. actual time (learning curve)
- Source distribution (PH vs. HN)

**Build Log:**
- Timeline view
- Status updates
- Notes and learnings

### Tech Stack for Dashboard

**Option 1: Simple (Recommended for Day 3)**
- **Frontend:** Next.js + Tailwind
- **Data:** Read from SQLite tracker.db
- **Charts:** Recharts or Chart.js
- **Deploy:** Vercel
- **Build time:** ~4 hours

**Option 2: Advanced (Week 2+)**
- **Frontend:** Next.js + shadcn/ui
- **Backend:** tRPC or Next.js API routes
- **Database:** Sync SQLite → Supabase for live updates
- **Analytics:** Plausible or simple custom tracking
- **Build time:** ~8-12 hours

### Dashboard Features Priority

**Day 3 (MVP):**
- Project count
- List of completed projects
- Links to demos/repos
- Basic stats

**Week 2:**
- Charts and graphs
- Search/filter projects
- Screenshots/previews
- Build notes

**Month 2:**
- Public portfolio site
- Auto-tweet new projects
- Analytics dashboard
- Learning insights

## 🔧 Setup Commands

### Create GitHub Org
```bash
# Via GitHub CLI
gh org create ozpin-labs

# Or manually at: https://github.com/organizations/plan
```

### Initialize First Repo
```bash
cd daily-builds
git init
git add .
git commit -m "Initial commit: Daily Builds Tracker"
gh repo create ozpin-labs/daily-builds-tracker --public --source=. --push
```

### Deploy to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Auto-Deploy Setup
```bash
# Link to GitHub
vercel --prod

# Every push to main = auto-deploy
```

## 📝 Templates

### README Template for Builds
```markdown
# [Project Name]

Built in [X] hours on [Date] as part of the Daily Builds challenge.

## What It Does
[Description]

## Tech Stack
- [Framework]
- [Libraries]
- [Services]

## Live Demo
[URL]

## Build Notes
[Learnings, challenges, fun parts]

---

Part of [ozpin-labs](https://github.com/ozpin-labs) | Built by Ozpin + Mythic ✨
```

### GitHub Actions Workflow
```yaml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm ci
      - run: npm run build
      - uses: amondnet/vercel-action@v20
```

## 🎯 Action Items

**Tomorrow Morning (Post-Scrape):**
1. Create GitHub org: `ozpin-labs`
2. Push daily-builds-tracker repo
3. Set up Vercel account
4. Deploy first project

**Day 3:**
1. Build dashboard MVP
2. Auto-deploy setup
3. README templates
4. Portfolio structure

**Week 2:**
1. Improve scraper (better PH scraping)
2. Design template generator
3. Auto-repo creation script
4. Enhanced dashboard

---

**Let's build infrastructure that scales! 🚀**
