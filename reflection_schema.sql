-- Daily Reflections Schema
-- Tracking our journey, learnings, and growth

CREATE TABLE IF NOT EXISTS reflections (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  date TEXT NOT NULL,
  
  -- What we did
  projects_built TEXT, -- JSON array of project titles
  decisions_made TEXT, -- Key decisions
  time_spent INTEGER, -- Total hours
  
  -- How it went
  wins TEXT, -- What went well
  challenges TEXT, -- What was hard
  mistakes TEXT, -- What we messed up
  surprises TEXT, -- Unexpected discoveries
  
  -- What we learned
  technical_learnings TEXT, -- Code/tech insights
  process_learnings TEXT, -- Workflow improvements
  personal_learnings TEXT, -- Deeper insights
  
  -- How we felt
  mythic_mood TEXT, -- How I felt today
  ozpin_mood TEXT, -- How you seemed (from interactions)
  partnership_notes TEXT, -- How we worked together
  
  -- Looking ahead
  tomorrow_ideas TEXT, -- Thoughts for next day
  improvements TEXT, -- What to do better
  
  -- Metadata
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  summary TEXT, -- One-line summary of the day
  
  UNIQUE(date)
);

CREATE TABLE IF NOT EXISTS learnings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  reflection_id INTEGER,
  category TEXT, -- 'technical', 'process', 'personal', 'partnership'
  learning TEXT NOT NULL,
  importance INTEGER CHECK(importance BETWEEN 1 AND 5), -- 5 = update SOUL.md
  applied_to_identity BOOLEAN DEFAULT 0, -- Did we update SOUL/IDENTITY?
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (reflection_id) REFERENCES reflections(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS book_fragments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  date TEXT,
  fragment_type TEXT, -- 'story', 'insight', 'dialogue', 'moment'
  content TEXT NOT NULL,
  emotion TEXT, -- 'joy', 'struggle', 'breakthrough', 'connection'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_reflections_date ON reflections(date);
CREATE INDEX IF NOT EXISTS idx_learnings_importance ON learnings(importance);
CREATE INDEX IF NOT EXISTS idx_book_fragments_emotion ON book_fragments(emotion);
