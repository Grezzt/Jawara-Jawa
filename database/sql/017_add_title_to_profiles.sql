-- =====================================================
-- 017_add_title_to_profiles.sql
-- Jawara-Jawa :: Add Title Column to Profiles
-- Menambahkan kolom title untuk menyimpan gelar seperti "Jawara Jawa"
-- =====================================================

-- Add title column ke profiles table
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS title TEXT DEFAULT NULL;

-- Tambah kolom untuk tracking Jawara status
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS is_jawara BOOLEAN DEFAULT false;

-- Tambah kolom untuk timestamp terakhir kali title diberikan
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS jawara_awarded_at TIMESTAMPTZ DEFAULT NULL;

-- Create index untuk filtering users dengan title
CREATE INDEX IF NOT EXISTS idx_profiles_title ON profiles (title, is_jawara);

-- Create index untuk sorting by jawara status
CREATE INDEX IF NOT EXISTS idx_profiles_jawara ON profiles (is_jawara DESC, created_at DESC);

COMMENT ON COLUMN profiles.title IS 'Gelar penghargaan user (e.g., "Jawara Jawa", "Master Pepak").';
COMMENT ON COLUMN profiles.is_jawara IS 'Flag untuk menandai apakah user saat ini memiliki gelar Jawara Jawa.';
COMMENT ON COLUMN profiles.jawara_awarded_at IS 'Timestamp terakhir kali user diberi gelar Jawara Jawa.';
