-- =====================================================
-- 015_auth_username_setup.sql
-- Jawara-Jawa :: Auth & Username Setup
-- Menambah kolom is_guest, tambah RLS insert policy,
-- dan update trigger handle_new_user untuk anonymous users
-- =====================================================

-- Tambah kolom is_guest ke tabel profiles
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS is_guest BOOLEAN NOT NULL DEFAULT FALSE;

-- Tambah kolom is_anonymous untuk sinkron dengan Supabase anonymous auth
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS provider TEXT DEFAULT 'email';

-- Policy: user authenticated (termasuk anonymous) bisa insert profil sendiri
-- Dibutuhkan saat guest login via signInAnonymously() lalu insert profil
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE tablename = 'profiles' AND policyname = 'profiles_insert_own'
  ) THEN
    CREATE POLICY "profiles_insert_own"
      ON profiles FOR INSERT TO authenticated
      WITH CHECK (auth.uid() = id);
  END IF;
END $$;

-- Update trigger handle_new_user untuk menyertakan provider info
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
  v_provider TEXT;
  v_is_guest BOOLEAN;
BEGIN
  -- Deteksi provider dari raw_app_meta_data
  v_provider := COALESCE(
    NEW.raw_app_meta_data ->> 'provider',
    'email'
  );

  -- Anonymous user = guest
  v_is_guest := COALESCE(
    (NEW.raw_app_meta_data ->> 'provider') = 'anonymous',
    FALSE
  );

  INSERT INTO public.profiles (id, display_name, avatar_url, email, provider, is_guest)
  VALUES (
    NEW.id,
    COALESCE(
      NEW.raw_user_meta_data ->> 'full_name',
      NEW.raw_user_meta_data ->> 'display_name',
      SPLIT_PART(NEW.email, '@', 1)
    ),
    NEW.raw_user_meta_data ->> 'avatar_url',
    NEW.email,
    v_provider,
    v_is_guest
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Pastikan trigger masih terpasang (re-create jika perlu)
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- Index untuk is_guest
CREATE INDEX IF NOT EXISTS idx_profiles_is_guest ON profiles (is_guest);

COMMENT ON COLUMN profiles.is_guest IS 'TRUE jika user masuk sebagai tamu (anonymous sign-in)';
COMMENT ON COLUMN profiles.provider IS 'Provider auth: email, google, anonymous, dll';
