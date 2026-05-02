-- Announcements table for Council News board
CREATE TABLE IF NOT EXISTS announcements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT 'general'
    CHECK (category IN ('rule_change', 'event', 'general')),
  pinned boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read announcements"
  ON announcements FOR SELECT
  TO anon, authenticated
  USING (true);

-- MGE Events table
CREATE TABLE IF NOT EXISTS mge_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  commander_name text NOT NULL DEFAULT '',
  start_date date,
  status text NOT NULL DEFAULT 'upcoming'
    CHECK (status IN ('upcoming', 'active', 'completed')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE mge_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read mge_events"
  ON mge_events FOR SELECT
  TO anon, authenticated
  USING (true);

-- MGE Players (approved top-15 list per event)
CREATE TABLE IF NOT EXISTS mge_players (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  mge_event_id uuid NOT NULL REFERENCES mge_events(id) ON DELETE CASCADE,
  governor_name text NOT NULL,
  governor_id text NOT NULL DEFAULT '',
  power text NOT NULL DEFAULT '',
  position integer NOT NULL CHECK (position >= 1 AND position <= 15),
  status text NOT NULL DEFAULT 'approved'
    CHECK (status IN ('approved', 'pending')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE mge_players ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read mge_players"
  ON mge_players FOR SELECT
  TO anon, authenticated
  USING (true);

-- Seed some sample data
INSERT INTO announcements (title, content, category, pinned) VALUES
  ('Welcome to Kingdom 2902', 'We are excited to launch the new alliance website! Check back here for all major kingdom decisions and updates from the Council.', 'general', true),
  ('Off-Season Farming Rules', 'During off-season, all members must follow the designated farming zones. Zone 3 is reserved for main alliance only. Violators will receive a warning.', 'rule_change', false),
  ('KvK Season 9 Preparation', 'Council has decided on war camp assignments. Check Discord for your camp placement. Training phase begins next week.', 'event', false);

INSERT INTO mge_events (title, commander_name, start_date, status) VALUES
  ('MGE Season 12', 'Leonidas I', '2026-04-15', 'upcoming');
