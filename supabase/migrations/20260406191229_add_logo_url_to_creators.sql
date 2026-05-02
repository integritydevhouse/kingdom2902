/*
  # Add logo_url column to creators table

  1. Changes
    - Add `logo_url` column to `creators` table for storing the creator's channel logo/avatar URL
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'creators' AND column_name = 'logo_url'
  ) THEN
    ALTER TABLE creators ADD COLUMN logo_url text DEFAULT NULL;
  END IF;
END $$;
