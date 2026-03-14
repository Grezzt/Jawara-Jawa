-- =====================================================
-- 010_create_profiles.sql
-- Jawara-Jawa :: Tabel Profiles (Supabase Auth Extension)
-- Extends auth.users dari Supabase Auth
-- JALANKAN SETELAH: setup Supabase Auth (aktifkan Google OAuth di dashboard)
-- =====================================================

-- Tabel profiles: satu baris per user yang mendaftar
-- Otomatis terisi via trigger ketika user baru sign up
CREATE TABLE IF NOT EXISTS profiles (
    id              UUID        PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    username        TEXT        UNIQUE,                  -- username pilihan user (nullable awal)
    display_name    TEXT,                               -- nama display (dari Google: name)
    avatar_url      TEXT,                               -- URL foto profil (dari Google)
    email           TEXT,                               -- email (sync dari auth.users)
    total_xp        INT         NOT NULL DEFAULT 0,     -- total XP untuk sistem liga
    bio             TEXT,                               -- deskripsi singkat user
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Trigger: auto-update updated_at
CREATE OR REPLACE TRIGGER trigger_profiles_updated_at
    BEFORE UPDATE ON profiles
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Trigger: otomatis buat profil saat user baru sign up
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, display_name, avatar_url, email)
    VALUES (
        NEW.id,
        NEW.raw_user_meta_data ->> 'full_name',
        NEW.raw_user_meta_data ->> 'avatar_url',
        NEW.email
    )
    ON CONFLICT (id) DO NOTHING;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Pasang trigger ke auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION handle_new_user();

-- RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Semua orang bisa lihat profil publik
CREATE POLICY "profiles_select_public"
    ON profiles FOR SELECT TO anon, authenticated USING (true);

-- User hanya bisa update profil sendiri
CREATE POLICY "profiles_update_own"
    ON profiles FOR UPDATE TO authenticated
    USING (auth.uid() = id)
    WITH CHECK (auth.uid() = id);

-- Insert hanya via trigger (service role)
CREATE POLICY "profiles_insert_trigger"
    ON profiles FOR INSERT TO service_role WITH CHECK (true);

-- Index
CREATE INDEX IF NOT EXISTS idx_profiles_username ON profiles (username);
CREATE INDEX IF NOT EXISTS idx_profiles_total_xp ON profiles (total_xp DESC);

COMMENT ON TABLE profiles IS 'Profil publik user yang terintegrasi dengan Supabase Auth. Dibuat otomatis saat user sign up.';
COMMENT ON COLUMN profiles.total_xp IS 'Total XP akumulatif sepanjang waktu. Dipakai untuk menentukan posisi liga.';
