import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabaseServiceKey = import.meta.env.VITE_SUPABASE_SERVICE_KEY;

// Without env vars, createClient throws at module load and the entire app fails
// to mount, leaving a blank dark page. Fall back to a placeholder client so the
// UI still renders; Supabase-backed sections will surface their own load errors.
const PLACEHOLDER_URL = 'https://placeholder.supabase.co';
const PLACEHOLDER_KEY = 'placeholder-anon-key';

if (!supabaseUrl || !supabaseAnonKey) {
  console.error(
    '[supabase] Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY. ' +
      'Set them in Netlify site environment variables and redeploy.'
  );
}

export const supabase = createClient(
  supabaseUrl || PLACEHOLDER_URL,
  supabaseAnonKey || PLACEHOLDER_KEY
);

export const supabaseAdmin = supabaseServiceKey
  ? createClient(supabaseUrl || PLACEHOLDER_URL, supabaseServiceKey)
  : supabase;

export interface Creator {
  id: string;
  name: string;
  handle: string;
  channel_url: string;
  description: string;
  tags: string[];
  accent_color: string;
  featured: boolean;
  sort_order: number;
  created_at: string;
  logo_url?: string | null;
}
