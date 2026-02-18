#!/usr/bin/env node
/**
 * Daily Builds Tracker - Scraper
 * Scrapes Product Hunt and Hacker News for interesting, buildable ideas
 */

const axios = require('axios');
const cheerio = require('cheerio');
const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'tracker.db');

// Complexity scoring criteria
const COMPLEXITY_FACTORS = {
  hasBackend: 3,
  hasAuth: 2,
  hasDatabase: 2,
  hasPayments: 3,
  hasAI: 2,
  hasRealtime: 2,
  isSimpleUI: -2
};

async function loadDatabase() {
  const SQL = await initSqlJs();
  const buffer = fs.readFileSync(DB_PATH);
  return new SQL.Database(buffer);
}

function saveDatabase(db) {
  const data = db.export();
  const buffer = Buffer.from(data);
  fs.writeFileSync(DB_PATH, buffer);
}

async function scrapeHackerNews() {
  console.log('🔍 Scraping Hacker News...');
  const ideas = [];
  
  try {
    // Get top stories
    const topStoriesRes = await axios.get('https://hacker-news.firebaseio.com/v0/topstories.json');
    const topStories = topStoriesRes.data.slice(0, 30);
    
    for (const storyId of topStories) {
      const storyRes = await axios.get(`https://hacker-news.firebaseio.com/v0/item/${storyId}.json`);
      const story = storyRes.data;
      
      // Filter for Show HN posts or interesting titles
      if (!story.title) continue;
      
      const isShowHN = story.title.toLowerCase().includes('show hn');
      const hasKeywords = /\b(built|made|created|launched|released)\b/i.test(story.title);
      
      if (isShowHN || hasKeywords) {
        const complexity = estimateComplexity(story.title + ' ' + (story.text || ''));
        const buildTime = complexityToBuildTime(complexity);
        
        // Filter for 4-12 hour builds
        if (buildTime >= 4 && buildTime <= 12) {
          ideas.push({
            title: story.title.replace(/^(Show HN|Ask HN):\s*/i, '').trim(),
            source: 'hackernews',
            source_url: `https://news.ycombinator.com/item?id=${story.id}`,
            description: story.text || story.title,
            complexity_score: complexity,
            build_time_estimate: buildTime,
            category: categorize(story.title)
          });
        }
      }
    }
  } catch (error) {
    console.error('❌ HN scraping error:', error.message);
  }
  
  console.log(`  Found ${ideas.length} buildable ideas from HN`);
  return ideas;
}

async function scrapeProductHunt() {
  console.log('🔍 Scraping Product Hunt...');
  const ideas = [];
  
  try {
    // Scrape Product Hunt homepage (no API key needed for basic scraping)
    const res = await axios.get('https://www.producthunt.com/', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });
    
    const $ = cheerio.load(res.data);
    
    // Parse products (this is fragile and may need updates)
    $('a[href*="/posts/"]').slice(0, 20).each((i, elem) => {
      const title = $(elem).find('h3, h2, strong').first().text().trim();
      const description = $(elem).find('p, span').first().text().trim();
      const url = 'https://www.producthunt.com' + $(elem).attr('href');
      
      if (title && description) {
        const complexity = estimateComplexity(title + ' ' + description);
        const buildTime = complexityToBuildTime(complexity);
        
        // Filter for 4-12 hour builds
        if (buildTime >= 4 && buildTime <= 12) {
          ideas.push({
            title,
            source: 'producthunt',
            source_url: url,
            description,
            complexity_score: complexity,
            build_time_estimate: buildTime,
            category: categorize(title + ' ' + description)
          });
        }
      }
    });
  } catch (error) {
    console.error('❌ PH scraping error:', error.message);
  }
  
  console.log(`  Found ${ideas.length} buildable ideas from PH`);
  return ideas;
}

function estimateComplexity(text) {
  const lower = text.toLowerCase();
  let score = 5; // base complexity
  
  // Add complexity for various factors
  if (/\b(api|backend|server|database|db)\b/.test(lower)) score += COMPLEXITY_FACTORS.hasBackend;
  if (/\b(auth|login|signup|authentication)\b/.test(lower)) score += COMPLEXITY_FACTORS.hasAuth;
  if (/\b(postgres|mysql|mongodb|firebase|supabase)\b/.test(lower)) score += COMPLEXITY_FACTORS.hasDatabase;
  if (/\b(payment|stripe|checkout|billing)\b/.test(lower)) score += COMPLEXITY_FACTORS.hasPayments;
  if (/\b(ai|llm|gpt|machine learning|ml)\b/.test(lower)) score += COMPLEXITY_FACTORS.hasAI;
  if (/\b(realtime|websocket|live|chat)\b/.test(lower)) score += COMPLEXITY_FACTORS.hasRealtime;
  if (/\b(simple|minimal|basic|landing page)\b/.test(lower)) score += COMPLEXITY_FACTORS.isSimpleUI;
  
  return Math.max(1, Math.min(10, score));
}

function complexityToBuildTime(complexity) {
  // Rough mapping: complexity 1-10 -> 2-20 hours
  return Math.round(complexity * 2);
}

function categorize(text) {
  const lower = text.toLowerCase();
  
  if (/\b(ai|llm|gpt|ml)\b/.test(lower)) return 'AI/ML';
  if (/\b(dev|developer|code|programming)\b/.test(lower)) return 'Developer Tools';
  if (/\b(design|ui|ux|figma)\b/.test(lower)) return 'Design';
  if (/\b(productivity|todo|task|note)\b/.test(lower)) return 'Productivity';
  if (/\b(social|community|chat|messaging)\b/.test(lower)) return 'Social';
  if (/\b(analytics|dashboard|data|chart)\b/.test(lower)) return 'Analytics';
  if (/\b(finance|money|payment|crypto)\b/.test(lower)) return 'Finance';
  if (/\b(game|gaming)\b/.test(lower)) return 'Gaming';
  
  return 'Other';
}

async function saveIdeas(ideas) {
  const db = await loadDatabase();
  
  console.log(`💾 Saving ${ideas.length} ideas to database...`);
  
  for (const idea of ideas) {
    const stmt = db.prepare(`
      INSERT INTO ideas (title, source, source_url, description, complexity_score, build_time_estimate, category)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    
    stmt.run([
      idea.title,
      idea.source,
      idea.source_url,
      idea.description,
      idea.complexity_score,
      idea.build_time_estimate,
      idea.category
    ]);
  }
  
  saveDatabase(db);
  db.close();
  
  console.log('✅ Ideas saved!');
}

function rankAndFilter(ideas) {
  console.log('📊 Ranking ideas...');
  
  // Sort by: lower complexity first, then by build time
  const ranked = ideas.sort((a, b) => {
    if (a.complexity_score !== b.complexity_score) {
      return a.complexity_score - b.complexity_score;
    }
    return a.build_time_estimate - b.build_time_estimate;
  });
  
  // Take top 5
  return ranked.slice(0, 5);
}

async function displayIdeas() {
  const db = await loadDatabase();
  
  const stmt = db.prepare(`
    SELECT * FROM ideas 
    WHERE status = 'pending' 
    AND date(scraped_at) = date('now')
    ORDER BY complexity_score ASC, build_time_estimate ASC
    LIMIT 5
  `);
  
  const ideas = [];
  while (stmt.step()) {
    ideas.push(stmt.getAsObject());
  }
  
  db.close();
  
  if (ideas.length === 0) {
    console.log('\n📭 No new ideas today yet.');
    return;
  }
  
  console.log('\n✨ Today\'s Top 5 Buildable Ideas:');
  console.log('='.repeat(60));
  
  ideas.forEach((idea, i) => {
    console.log(`\n${i + 1}. ${idea.title}`);
    console.log(`   Source: ${idea.source} | Category: ${idea.category}`);
    console.log(`   Complexity: ${idea.complexity_score}/10 | Est. Time: ${idea.build_time_estimate}h`);
    console.log(`   ${idea.source_url}`);
    console.log(`   ${idea.description.substring(0, 100)}...`);
  });
  
  console.log('\n' + '='.repeat(60));
}

async function main() {
  console.log('🚀 Daily Builds Tracker - Scraper');
  console.log('-'.repeat(60));
  
  const isTest = process.argv.includes('--test');
  const displayOnly = process.argv.includes('--display');
  
  if (displayOnly) {
    await displayIdeas();
    return;
  }
  
  try {
    // Scrape sources
    const hnIdeas = await scrapeHackerNews();
    const phIdeas = await scrapeProductHunt();
    
    const allIdeas = [...hnIdeas, ...phIdeas];
    
    if (allIdeas.length === 0) {
      console.log('\n❌ No ideas found. Try again later.');
      return;
    }
    
    // Rank and filter to top 5
    const top5 = rankAndFilter(allIdeas);
    
    // Save to database
    await saveIdeas(top5);
    
    // Display results
    await displayIdeas();
    
    console.log('\n✅ Scraping complete!');
    
  } catch (error) {
    console.error('❌ Scraping failed:', error);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { scrapeHackerNews, scrapeProductHunt };
