-- Daily Builds Tracker Database Schema
-- Created: 2026-02-17

CREATE TABLE IF NOT EXISTS ideas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  source TEXT NOT NULL, -- 'producthunt' or 'hackernews'
  source_url TEXT,
  description TEXT,
  complexity_score INTEGER CHECK(complexity_score BETWEEN 1 AND 10),
  build_time_estimate INTEGER, -- in hours
  category TEXT,
  scraped_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'in_design', 'building', 'completed', 'skipped'))
);

CREATE TABLE IF NOT EXISTS designs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  idea_id INTEGER NOT NULL,
  components TEXT, -- JSON array
  tech_stack TEXT, -- JSON object
  file_structure TEXT,
  design_notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (idea_id) REFERENCES ideas(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS builds (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  idea_id INTEGER NOT NULL,
  repo_url TEXT,
  demo_url TEXT,
  build_log TEXT,
  started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP,
  FOREIGN KEY (idea_id) REFERENCES ideas(id) ON DELETE CASCADE
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_ideas_status ON ideas(status);
CREATE INDEX IF NOT EXISTS idx_ideas_scraped_at ON ideas(scraped_at);
CREATE INDEX IF NOT EXISTS idx_ideas_source ON ideas(source);
CREATE INDEX IF NOT EXISTS idx_designs_idea_id ON designs(idea_id);
CREATE INDEX IF NOT EXISTS idx_builds_idea_id ON builds(idea_id);
