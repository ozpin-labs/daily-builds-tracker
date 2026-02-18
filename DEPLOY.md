# Deployment Guide 🚀

## Infrastructure Ready

✅ **GitHub:** ozpin-labs organization created  
✅ **Vercel:** CLI installed + token configured  
✅ **Railway:** Account ready (free $5/month credit)  

## Deployment Options

### Option 1: Vercel (Most Projects)

**For:** Static sites, Next.js, React, Vue, frontends

**Deploy:**
```powershell
# From workspace root
.\deploy.ps1 daily-builds\project-folder

# Production deploy
.\deploy.ps1 daily-builds\project-folder --prod
```

**What happens:**
- Uploads to Vercel
- Builds automatically
- Gets live URL
- Auto-SSL certificate

**Cost:** FREE (unlimited)

### Option 2: GitHub Pages (Simple Demos)

**For:** Pure HTML/CSS/JS, no build step

**Deploy:**
```bash
# Push to GitHub
# Enable Pages in repo settings
# Select branch: main
# Folder: / (root)
```

**URL:** `https://ozpin-labs.github.io/repo-name`

**Cost:** FREE

### Option 3: Railway (Backend/Database)

**For:** Node.js APIs, Python servers, databases

**Deploy:**
```bash
# From project folder
railway login
railway init
railway up
```

**Cost:** FREE ($5/month credit)

## Workflow for Daily Builds

### New Project Deployment

1. **Build the project** (during the day)
2. **Test locally** (make sure it works)
3. **Push to GitHub** (if git installed):
   ```powershell
   cd daily-builds\project-name
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://[token]@github.com/ozpin-labs/project-name.git
   git push -u origin main
   ```
4. **Deploy to Vercel**:
   ```powershell
   .\deploy.ps1 daily-builds\project-name --prod
   ```
5. **Get live URL** from Vercel output
6. **Update project README** with demo link

### Quick Deploy (No GitHub)

If you just want to see it live fast:

```powershell
.\deploy.ps1 daily-builds\project-name
```

Done! Preview URL generated instantly.

## Token Storage

**Security note:** Tokens are in these files:
- `deploy.ps1` - Vercel token
- `daily-builds\push-to-github.ps1` - GitHub PAT

Both expire in 90 days (Feb 2026 → May 2026).

When they expire, regenerate and update scripts.

## Vercel Features We'll Use

**Preview Deployments:**
- Every push gets a unique URL
- Test before promoting to production
- Share with others for feedback

**Production Deployments:**
- Stable URL (project-name.vercel.app)
- Custom domain possible (later)
- Analytics included

**Environment Variables:**
- Set API keys securely
- Different values for preview vs prod

## Next Steps

**Once git finishes installing:**
1. Push daily-builds-tracker to GitHub
2. Deploy dashboard (when built) to Vercel
3. Create deployment template for future projects
4. Automate: build → git → deploy in one script

**For tomorrow's builds:**
- Build locally
- Test
- Deploy to Vercel
- Get URL
- Ship! 🚀

---

**All infrastructure ready.** Just waiting on git install, then we're fully operational.

Patient. Ready. Sharp. ✨
