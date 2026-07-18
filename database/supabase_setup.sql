-- =========================================================================================
-- SUPABASE POSTGRESQL SCHEMA FOR THE BLOG APP (FLAT SCHEMA FOR MAXIMUM COMPATIBILITY)
-- Run this in your Supabase SQL Editor (https://supabase.com/dashboard/project/_/sql)
-- =========================================================================================

CREATE TABLE IF NOT EXISTS public.blog_posts (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  excerpt TEXT,
  content TEXT NOT NULL,
  category TEXT NOT NULL,
  read_time TEXT,
  author_name TEXT,
  author_avatar TEXT,
  date TEXT,
  image TEXT,
  status TEXT NOT NULL DEFAULT 'Published',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;

-- Create policies for client-side queries
-- Allow anyone to read the posts
CREATE POLICY "Allow public read access" ON public.blog_posts
  FOR SELECT USING (true);

-- Allow full access to service_role (automatically allowed, but explicitly documented)
CREATE POLICY "Allow full access for service_role" ON public.blog_posts
  FOR ALL TO service_role USING (true) WITH CHECK (true);
