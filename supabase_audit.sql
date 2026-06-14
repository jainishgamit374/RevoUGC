-- ============================================================
-- RUN THIS IN YOUR SUPABASE SQL EDITOR
-- It creates the videos table (if missing) and sets up policies
-- ============================================================

-- 1. CREATE the videos table (this is why you get 404 errors!)
CREATE TABLE IF NOT EXISTS public.videos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT DEFAULT '',
  category TEXT DEFAULT '',
  goal TEXT DEFAULT '',
  platform TEXT DEFAULT '',
  video_url TEXT NOT NULL,
  section TEXT NOT NULL DEFAULT 'local',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Enable Row Level Security
ALTER TABLE public.videos ENABLE ROW LEVEL SECURITY;

-- 3. Drop any old policies that might conflict
DROP POLICY IF EXISTS "Allow public read-write for videos" ON public.videos;
DROP POLICY IF EXISTS "Allow public read for videos" ON public.videos;
DROP POLICY IF EXISTS "Allow auth insert videos" ON public.videos;
DROP POLICY IF EXISTS "Allow auth update videos" ON public.videos;
DROP POLICY IF EXISTS "Allow auth delete videos" ON public.videos;
DROP POLICY IF EXISTS "Allow public read" ON public.videos;

-- 4. Create clean policies
-- Public can read all videos (no auth needed for website visitors)
CREATE POLICY "Allow public read for videos"
  ON public.videos FOR SELECT USING (true);

-- Only authenticated users (admin) can insert
CREATE POLICY "Allow auth insert videos"
  ON public.videos FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

-- Only authenticated users (admin) can update
CREATE POLICY "Allow auth update videos"
  ON public.videos FOR UPDATE USING (auth.uid() IS NOT NULL);

-- Only authenticated users (admin) can delete
CREATE POLICY "Allow auth delete videos"
  ON public.videos FOR DELETE USING (auth.uid() IS NOT NULL);

-- 5. Enable Realtime on the videos table
DO $$
BEGIN
  ALTER PUBLICATION supabase_realtime ADD TABLE public.videos;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

-- 6. Create the public storage bucket used by admin video uploads
INSERT INTO storage.buckets (id, name, public)
VALUES ('videos', 'videos', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Allow public read for videos bucket" ON storage.objects;
DROP POLICY IF EXISTS "Allow auth insert for videos bucket" ON storage.objects;
DROP POLICY IF EXISTS "Allow auth update for videos bucket" ON storage.objects;
DROP POLICY IF EXISTS "Allow auth delete for videos bucket" ON storage.objects;

CREATE POLICY "Allow public read for videos bucket"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'videos');

CREATE POLICY "Allow auth insert for videos bucket"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'videos' AND auth.uid() IS NOT NULL);

CREATE POLICY "Allow auth update for videos bucket"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'videos' AND auth.uid() IS NOT NULL);

CREATE POLICY "Allow auth delete for videos bucket"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'videos' AND auth.uid() IS NOT NULL);

-- 7. Verify everything worked
SELECT 'Table created' AS status, COUNT(*) AS row_count FROM public.videos;
