-- Database initialization for REVO UGC
-- Copy and paste this entire file into the Supabase SQL Editor and click 'Run'.

-- 1. Create the Projects table
CREATE TABLE public.projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  color TEXT NOT NULL,
  image TEXT,
  "projectUrl" TEXT
);

-- 2. Create the Testimonials table
CREATE TABLE public.testimonials (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  quote TEXT NOT NULL,
  name TEXT NOT NULL,
  company TEXT NOT NULL,
  initials TEXT NOT NULL
);

-- 3. Create the Pricing Plans table
CREATE TABLE public.pricing_plans (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  name TEXT NOT NULL,
  price TEXT NOT NULL,
  description TEXT NOT NULL,
  features TEXT[] NOT NULL,
  popular BOOLEAN DEFAULT false
);

-- 4. Enable Realtime updates so changes exist instantly on the frontend
ALTER PUBLICATION supabase_realtime ADD TABLE projects;
ALTER PUBLICATION supabase_realtime ADD TABLE testimonials;
ALTER PUBLICATION supabase_realtime ADD TABLE pricing_plans;

-- 5. Security (RLS) policies 
-- Automatically allows website visitors & your admin panel to read/write.
-- In a future scalable update, you should restrict writes to only authenticated admins!
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pricing_plans ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read-write for projects" ON public.projects FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public read-write for testimonials" ON public.testimonials FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public read-write for pricing_plans" ON public.pricing_plans FOR ALL USING (true) WITH CHECK (true);

-- 5. Create Videos Table
CREATE TABLE public.videos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  video_url TEXT NOT NULL
);

ALTER PUBLICATION supabase_realtime ADD TABLE videos;
ALTER TABLE public.videos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read-write for videos" ON public.videos FOR ALL USING (true) WITH CHECK (true);

-- 6. Storage Bucket for Videos
insert into storage.buckets (id, name, public) values ('videos', 'videos', true);
create policy "Allow public read for videos bucket" on storage.objects for select using ( bucket_id = 'videos' );
create policy "Allow public insert for videos bucket" on storage.objects for insert with check ( bucket_id = 'videos' );
create policy "Allow public update for videos bucket" on storage.objects for update using ( bucket_id = 'videos' );
create policy "Allow public delete for videos bucket" on storage.objects for delete using ( bucket_id = 'videos' );
