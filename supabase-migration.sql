-- PolaLog: Supabase Migration
-- Run this SQL in your Supabase SQL Editor to create the cards table.

CREATE TABLE IF NOT EXISTS cards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  image TEXT,
  caption TEXT DEFAULT '',
  journal TEXT DEFAULT '',
  date TEXT DEFAULT '',
  filter TEXT DEFAULT 'Normal',
  has_tape BOOLEAN DEFAULT FALSE,
  position_x FLOAT DEFAULT 0,
  position_y FLOAT DEFAULT 0,
  scale FLOAT DEFAULT 1,
  aspect_ratio FLOAT DEFAULT 1,
  signature TEXT,
  stickers JSONB DEFAULT '[]'::jsonb,
  rotation FLOAT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (optional, for public access without auth)
ALTER TABLE cards ENABLE ROW LEVEL SECURITY;

-- Allow all operations for anonymous users (adjust for production)
CREATE POLICY "Allow all access" ON cards
  FOR ALL
  USING (true)
  WITH CHECK (true);
