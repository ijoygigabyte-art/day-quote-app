-- ============================================================
-- CLAUDE OPUS — Supabase Schema + Row Level Security
-- Run this once in Supabase Table Editor → SQL Editor
-- ============================================================

-- 1. Create quotes table
CREATE TABLE IF NOT EXISTS quotes (
  id         SERIAL PRIMARY KEY,
  text       TEXT        NOT NULL,
  author     TEXT        NOT NULL DEFAULT 'Unknown',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Index for random/recent queries
CREATE INDEX IF NOT EXISTS quotes_id_idx ON quotes (id);

-- 3. Enable Row Level Security
ALTER TABLE quotes ENABLE ROW LEVEL SECURITY;

-- 4. Allow anyone to READ quotes (public)
CREATE POLICY "public_read" ON quotes
  FOR SELECT USING (true);

-- 5. Deny all writes from client (writes go through admin API only)
-- No INSERT/UPDATE/DELETE policy = denied by default when RLS is on

-- 6. Seed a few starter quotes (optional)
INSERT INTO quotes (text, author) VALUES
  ('The journey of a thousand miles begins with a single step.', 'Lao Tzu'),
  ('It does not matter how slowly you go as long as you do not stop.', 'Confucius'),
  ('Believe you can and you''re halfway there.', 'Theodore Roosevelt'),
  ('The only way to do great work is to love what you do.', 'Steve Jobs'),
  ('In the middle of every difficulty lies opportunity.', 'Albert Einstein');
