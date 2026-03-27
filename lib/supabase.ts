import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://tmbjjswbavleicfbzwds.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRtYmpqc3diYXZsZWljZmJ6d2RzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ1OTQ0MDgsImV4cCI6MjA5MDE3MDQwOH0.Z1KwkzUltO_l2-HWUShfWz2A4ZZB2Ox0nQ1Flo2rDf4';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
