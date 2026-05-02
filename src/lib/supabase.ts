import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabaseServiceKey = import.meta.env.VITE_SUPABASE_SERVICE_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const supabaseAdmin = supabaseServiceKey
  ? createClient(supabaseUrl, supabaseServiceKey)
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
