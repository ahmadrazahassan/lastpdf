-- ============================================================================
-- PDF Toolkit SaaS - Database Schema
-- Production-Ready SQL for Supabase
-- ============================================================================
-- Copy and paste this entire file into Supabase SQL Editor and run it
-- This will create all tables, policies, indexes, triggers, and storage
-- ============================================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_stat_statements";

-- ============================================================================
-- TABLES
-- ============================================================================

-- Users table (extends auth.users)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.users IS 'User profiles extending Supabase auth.users';

-- PDF Jobs table
CREATE TABLE IF NOT EXISTS public.pdf_jobs (
  id UUID NOT NULL DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  tool_type TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  input_files JSONB NOT NULL DEFAULT '[]'::jsonb,
  output_file TEXT,
  settings JSONB DEFAULT '{}'::jsonb,
  error_message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  CONSTRAINT valid_status CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
  CONSTRAINT valid_tool_type CHECK (tool_type IN (
    'compress', 'merge', 'split', 'pdf-to-word', 'word-to-pdf',
    'pdf-to-ppt', 'ppt-to-pdf', 'pdf-to-excel', 'excel-to-pdf',
    'edit', 'pdf-to-jpg', 'jpg-to-pdf'
  ))
);

COMMENT ON TABLE public.pdf_jobs IS 'Tracks all PDF processing jobs';
COMMENT ON COLUMN public.pdf_jobs.user_id IS 'NULL for anonymous users';
COMMENT ON COLUMN public.pdf_jobs.input_files IS 'Array of file metadata as JSON';
COMMENT ON COLUMN public.pdf_jobs.settings IS 'Tool-specific settings as JSON';

-- Usage Stats table
CREATE TABLE IF NOT EXISTS public.usage_stats (
  id UUID NOT NULL DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  tool_type TEXT NOT NULL,
  file_size BIGINT NOT NULL,
  processing_time INTEGER,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT valid_file_size CHECK (file_size >= 0),
  CONSTRAINT valid_processing_time CHECK (processing_time IS NULL OR processing_time >= 0)
);

COMMENT ON TABLE public.usage_stats IS 'Usage analytics and statistics';
COMMENT ON COLUMN public.usage_stats.file_size IS 'Total file size in bytes';
COMMENT ON COLUMN public.usage_stats.processing_time IS 'Processing time in milliseconds';

-- ============================================================================
-- INDEXES
-- ============================================================================

-- Users indexes
CREATE INDEX IF NOT EXISTS idx_users_email ON public.users(email);
CREATE INDEX IF NOT EXISTS idx_users_created_at ON public.users(created_at DESC);

-- PDF Jobs indexes
CREATE INDEX IF NOT EXISTS idx_pdf_jobs_user_id ON public.pdf_jobs(user_id);
CREATE INDEX IF NOT EXISTS idx_pdf_jobs_status ON public.pdf_jobs(status);
CREATE INDEX IF NOT EXISTS idx_pdf_jobs_tool_type ON public.pdf_jobs(tool_type);
CREATE INDEX IF NOT EXISTS idx_pdf_jobs_created_at ON public.pdf_jobs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_pdf_jobs_user_status ON public.pdf_jobs(user_id, status);

-- Usage Stats indexes
CREATE INDEX IF NOT EXISTS idx_usage_stats_user_id ON public.usage_stats(user_id);
CREATE INDEX IF NOT EXISTS idx_usage_stats_tool_type ON public.usage_stats(tool_type);
CREATE INDEX IF NOT EXISTS idx_usage_stats_created_at ON public.usage_stats(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_usage_stats_user_tool ON public.usage_stats(user_id, tool_type);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pdf_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.usage_stats ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view own profile"
  ON public.users FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.users FOR UPDATE
  USING (auth.uid() = id);

-- PDF Jobs policies
CREATE POLICY "Anyone can view their own jobs or anonymous jobs"
  ON public.pdf_jobs FOR SELECT
  USING (
    auth.uid() = user_id OR 
    user_id IS NULL OR
    auth.uid() IS NULL
  );

CREATE POLICY "Anyone can create jobs"
  ON public.pdf_jobs FOR INSERT
  WITH CHECK (
    auth.uid() = user_id OR 
    user_id IS NULL
  );

CREATE POLICY "Users can update their own jobs"
  ON public.pdf_jobs FOR UPDATE
  USING (
    auth.uid() = user_id OR 
    user_id IS NULL
  );

CREATE POLICY "Users can delete their own jobs"
  ON public.pdf_jobs FOR DELETE
  USING (
    auth.uid() = user_id OR 
    user_id IS NULL
  );

-- Usage Stats policies
CREATE POLICY "Users can view their own stats"
  ON public.usage_stats FOR SELECT
  USING (
    auth.uid() = user_id OR 
    user_id IS NULL
  );

CREATE POLICY "Anyone can create usage stats"
  ON public.usage_stats FOR INSERT
  WITH CHECK (
    auth.uid() = user_id OR 
    user_id IS NULL
  );

-- ============================================================================
-- FUNCTIONS
-- ============================================================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to handle new user creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'avatar_url', '')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to clean up old jobs
CREATE OR REPLACE FUNCTION public.cleanup_old_jobs(hours_old INTEGER DEFAULT 24)
RETURNS INTEGER AS $$
DECLARE
  deleted_count INTEGER;
BEGIN
  DELETE FROM public.pdf_jobs
  WHERE created_at < NOW() - (hours_old || ' hours')::INTERVAL
    AND user_id IS NULL;
  
  GET DIAGNOSTICS deleted_count = ROW_COUNT;
  RETURN deleted_count;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

COMMENT ON FUNCTION public.cleanup_old_jobs IS 'Deletes anonymous jobs older than specified hours';

-- ============================================================================
-- TRIGGERS
-- ============================================================================

-- Trigger for users updated_at
DROP TRIGGER IF EXISTS set_users_updated_at ON public.users;
CREATE TRIGGER set_users_updated_at
  BEFORE UPDATE ON public.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- Trigger for pdf_jobs updated_at
DROP TRIGGER IF EXISTS set_pdf_jobs_updated_at ON public.pdf_jobs;
CREATE TRIGGER set_pdf_jobs_updated_at
  BEFORE UPDATE ON public.pdf_jobs
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- Trigger for new user creation
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- ============================================================================
-- STORAGE
-- ============================================================================

-- Create storage bucket for PDF files
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'pdf-files',
  'pdf-files',
  false,
  104857600, -- 100MB limit
  ARRAY['application/pdf', 'image/jpeg', 'image/png', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet']
)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for pdf-files bucket
CREATE POLICY "Anyone can upload files"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'pdf-files');

CREATE POLICY "Users can view their own files"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'pdf-files' AND (
      auth.uid()::text = (storage.foldername(name))[1] OR
      (storage.foldername(name))[1] = 'anonymous'
    )
  );

CREATE POLICY "Users can delete their own files"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'pdf-files' AND (
      auth.uid()::text = (storage.foldername(name))[1] OR
      (storage.foldername(name))[1] = 'anonymous'
    )
  );

-- ============================================================================
-- INITIAL DATA (Optional)
-- ============================================================================

-- You can add any initial data here if needed
-- Example: INSERT INTO public.users (id, email) VALUES (...);

-- ============================================================================
-- VERIFICATION QUERIES
-- ============================================================================

-- Run these queries after executing the schema to verify everything is set up correctly:

-- Check tables exist
-- SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' ORDER BY table_name;

-- Check RLS is enabled
-- SELECT tablename, rowsecurity FROM pg_tables WHERE schemaname = 'public';

-- Check indexes
-- SELECT indexname, tablename FROM pg_indexes WHERE schemaname = 'public' ORDER BY tablename, indexname;

-- Check storage bucket
-- SELECT * FROM storage.buckets WHERE id = 'pdf-files';

-- ============================================================================
-- SUCCESS!
-- ============================================================================
-- If you see no errors, your database is ready!
-- Next steps:
-- 1. Verify tables in Supabase Dashboard → Table Editor
-- 2. Check RLS policies in Supabase Dashboard → Authentication → Policies
-- 3. Verify storage bucket in Supabase Dashboard → Storage
-- 4. Test your application!
-- ============================================================================
