-- Supabase Schema for RevouGC
-- Run this script in your Supabase SQL Editor to create the necessary tables.

-- 1. Projects Table
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT NOT NULL,
    color TEXT NOT NULL,
    image TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Testimonials Table
CREATE TABLE IF NOT EXISTS public.testimonials (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    quote TEXT NOT NULL,
    name TEXT NOT NULL,
    company TEXT NOT NULL,
    initials TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Pricing Plans Table
CREATE TABLE IF NOT EXISTS public.pricing_plans (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    price TEXT NOT NULL,
    description TEXT NOT NULL,
    features TEXT[] NOT NULL,
    popular BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pricing_plans ENABLE ROW LEVEL SECURITY;

-- Drop old policies if they exist (safe to run multiple times)
DROP POLICY IF EXISTS "Allow public read access to projects" ON public.projects;
DROP POLICY IF EXISTS "Allow public read access to testimonials" ON public.testimonials;
DROP POLICY IF EXISTS "Allow public read access to pricing_plans" ON public.pricing_plans;
DROP POLICY IF EXISTS "Allow authenticated users to insert projects" ON public.projects;
DROP POLICY IF EXISTS "Allow authenticated users to update projects" ON public.projects;
DROP POLICY IF EXISTS "Allow authenticated users to delete projects" ON public.projects;
DROP POLICY IF EXISTS "Allow authenticated users to insert testimonials" ON public.testimonials;
DROP POLICY IF EXISTS "Allow authenticated users to update testimonials" ON public.testimonials;
DROP POLICY IF EXISTS "Allow authenticated users to delete testimonials" ON public.testimonials;
DROP POLICY IF EXISTS "Allow authenticated users to insert pricing_plans" ON public.pricing_plans;
DROP POLICY IF EXISTS "Allow authenticated users to update pricing_plans" ON public.pricing_plans;
DROP POLICY IF EXISTS "Allow authenticated users to delete pricing_plans" ON public.pricing_plans;

-- Create Policies for Public Read Access
CREATE POLICY "Allow public read access to projects" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Allow public read access to testimonials" ON public.testimonials FOR SELECT USING (true);
CREATE POLICY "Allow public read access to pricing_plans" ON public.pricing_plans FOR SELECT USING (true);

-- Create Policies for Authenticated Write Access (Admin only)
-- IMPORTANT: auth.uid() IS NOT NULL checks if the user is actually logged in.
-- Previously auth.role() = 'authenticated' was used, which does NOT work
-- with the anon key — auth.role() returns 'anon' even for logged-in users.
CREATE POLICY "Allow authenticated users to insert projects" ON public.projects FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Allow authenticated users to update projects" ON public.projects FOR UPDATE USING (auth.uid() IS NOT NULL);
CREATE POLICY "Allow authenticated users to delete projects" ON public.projects FOR DELETE USING (auth.uid() IS NOT NULL);

CREATE POLICY "Allow authenticated users to insert testimonials" ON public.testimonials FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Allow authenticated users to update testimonials" ON public.testimonials FOR UPDATE USING (auth.uid() IS NOT NULL);
CREATE POLICY "Allow authenticated users to delete testimonials" ON public.testimonials FOR DELETE USING (auth.uid() IS NOT NULL);

CREATE POLICY "Allow authenticated users to insert pricing_plans" ON public.pricing_plans FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Allow authenticated users to update pricing_plans" ON public.pricing_plans FOR UPDATE USING (auth.uid() IS NOT NULL);
CREATE POLICY "Allow authenticated users to delete pricing_plans" ON public.pricing_plans FOR DELETE USING (auth.uid() IS NOT NULL);

-- Enable Realtime for all tables (required for live sync between admin and public pages)
ALTER PUBLICATION supabase_realtime ADD TABLE public.projects;
ALTER PUBLICATION supabase_realtime ADD TABLE public.testimonials;
ALTER PUBLICATION supabase_realtime ADD TABLE public.pricing_plans;
