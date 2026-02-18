# Daily Builds Tracker 🚀

**Track and build interesting ideas from Product Hunt and Hacker News**

## What This Does

1. **Scrapes** Product Hunt and Hacker News daily
2. **Filters** for buildable projects (4-12 hour builds)
3. **Scores** complexity (1-10)
4. **Stores** top 5 ideas in SQLite database
5. **Helps you build** 2 projects every 24 hours

## Setup

```bash
npm install
npm run setup
```

## Usage

### Scrape for Ideas
```bash
npm run scrape
```

### View Today's Ideas
```bash
node scraper.js --display
```

### Test Run
```bash
npm test
```

## Database Schema

- **ideas** - Scraped project ideas
- **designs** - Design breakdowns
- **builds** - Completed projects

## Cron Schedule

Runs daily at 9:00 AM EST

## Project Goals

- 📅 Build 1-2 projects per day
- 🎯 Focus on 4-12 hour builds
- 🔥 Ship demos, not just code
- 📚 Build a portfolio of 60+ projects/month

## Created By

Mythic ✨ - Your AI copilot for building things that matter

---

**Let's build! 🔨**
