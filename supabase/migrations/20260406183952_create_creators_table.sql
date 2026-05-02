/*
  # Create creators table

  1. New Tables
    - `creators`
      - `id` (uuid, primary key)
      - `name` (text) - Display name of the creator
      - `handle` (text) - YouTube handle (@username)
      - `channel_url` (text) - Full YouTube channel URL
      - `description` (text) - Short description of the creator's content
      - `tags` (text[]) - Content tags like "KVK", "F2P Guides", etc.
      - `accent_color` (text) - Hex color for visual identity
      - `featured` (boolean) - Whether this creator is featured/highlighted
      - `sort_order` (integer) - Display order
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on `creators` table
    - Add policy for public read access (creator data is public)

  3. Seed Data
    - Skinsie (Official RoK Content Creator)
    - Gainz Gaming
    - Shappy Gaming
*/

CREATE TABLE IF NOT EXISTS creators (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  handle text NOT NULL,
  channel_url text NOT NULL,
  description text NOT NULL DEFAULT '',
  tags text[] NOT NULL DEFAULT '{}',
  accent_color text NOT NULL DEFAULT '#06b6d4',
  featured boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE creators ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read creators"
  ON creators FOR SELECT
  TO anon, authenticated
  USING (true);

INSERT INTO creators (name, handle, channel_url, description, tags, accent_color, featured, sort_order)
VALUES
  (
    'Skinsie',
    '@Skinsie',
    'https://www.youtube.com/@Skinsie',
    'Official Rise of Kingdoms Content Creator bringing you the latest news, tips, and strategies. From governor builds to alliance coordination, Skinsie covers it all with energy and expertise.',
    ARRAY['Official Creator', 'Guides', 'Strategy', 'Builds'],
    '#f59e0b',
    true,
    1
  ),
  (
    'Gainz Gaming',
    '@gainzgaming1',
    'https://www.youtube.com/@gainzgaming1',
    'Dedicated RoK content creator focused on helping governors maximize their performance. Deep dives into mechanics, KVK strategy, and how to grow stronger every season.',
    ARRAY['KVK', 'Strategy', 'Mechanics', 'Growth'],
    '#06b6d4',
    false,
    2
  ),
  (
    'Shappy Gaming',
    '@ShappyGaming',
    'https://www.youtube.com/@ShappyGaming',
    'Your go-to source for Rise of Kingdoms early game guides and meta analysis. Whether you are a new governor or a seasoned veteran, Shappy breaks down the game in a way anyone can follow.',
    ARRAY['Early Game', 'Meta', 'F2P', 'Guides'],
    '#ef4444',
    false,
    3
  );
