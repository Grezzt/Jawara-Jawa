-- =====================================================
-- 012_create_liga_mingguan.sql
-- Jawara-Jawa :: Sistem Liga & Divisi Mingguan
-- User yang login akan masuk liga, bersaing XP mingguan
-- =====================================================

-- ─────────────────────────────────────────
-- Tabel: liga_divisions (Definisi Tier Liga/Pangkat)
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS liga_divisions (
    id              SERIAL      PRIMARY KEY,
    name            TEXT        NOT NULL UNIQUE,    -- Klasemen: "Sura", "Baya", "Jawara", dll
    tier_level      INT         NOT NULL UNIQUE,    -- 1 (Terendah) sampai 5 (Tertinggi)
    promo_quota     INT         NOT NULL,           -- Top N user di divisi ini yang naik pangkat
    demote_quota    INT         NOT NULL,           -- Bottom N user di divisi ini yang turun pangkat
    icon            TEXT,                           -- Icon medali/pangkat
    color_hex       TEXT,                           -- Warna UI
    description     TEXT
);

-- Seed Divisi (Bisa diganti dengan istilah/tingkatan Jawa)
INSERT INTO liga_divisions (name, tier_level, promo_quota, demote_quota, icon, color_hex, description) VALUES
('Pemula',   1, 20, 0,  '🪵', '#A67B5B', 'Pemula yang baru belajar bahasa Jawa.'),
('Sura',     2, 15, 10, '⚔️', '#C0C0C0', 'Prajurit menengah.'),
('Baya',     3, 10, 15, '🐊', '#FFD700', 'Prajurit elit berani mati.'),
('Senopati', 4, 5,  20, '🐴', '#E5E4E2', 'Panglima perang bahasa Jawa.'),
('Jawara',   5, 0,  25, '👑', '#8B5CF6', 'Tingkatan tertinggi para Jawara sejati.')
ON CONFLICT (name) DO NOTHING;

-- ─────────────────────────────────────────
-- Tabel: user_liga_weekly (Progress User per Minggu)
-- Otomatis reset setiap minggu (di-handle oleh cron job Supabase / API backend)
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS user_liga_weekly (
    id              UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID        NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    division_id     INT         NOT NULL REFERENCES liga_divisions(id) DEFAULT 1,
    week_start      DATE        NOT NULL,               -- Tanggal hari Senin minggu bersangkutan
    xp_gained       INT         NOT NULL DEFAULT 0,     -- XP yang dikumpulkan HANYA minggu ini
    matches_played  INT         NOT NULL DEFAULT 0,
    matches_won     INT         NOT NULL DEFAULT 0,
    is_promoted     BOOLEAN     DEFAULT false,          -- Flag jika naik divisi minggu lalu
    is_demoted      BOOLEAN     DEFAULT false,          -- Flag jika turun divisi minggu lalu
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    
    -- Satu user hanya punya 1 record aktif per minggu
    UNIQUE (user_id, week_start)
);

-- Trigger: auto-update updated_at
CREATE OR REPLACE TRIGGER trigger_user_liga_weekly_updated_at
    BEFORE UPDATE ON user_liga_weekly
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- RLS
ALTER TABLE liga_divisions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "liga_divisions_public_select" ON liga_divisions FOR SELECT TO public USING (true);

ALTER TABLE user_liga_weekly ENABLE ROW LEVEL SECURITY;
CREATE POLICY "user_liga_weekly_public_select" ON user_liga_weekly FOR SELECT TO public USING (true);
CREATE POLICY "user_liga_weekly_owner_update" ON user_liga_weekly FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
-- Insert biasanya dilakukan backend saat reset minggu
CREATE POLICY "user_liga_weekly_service_all" ON user_liga_weekly FOR ALL TO service_role USING (true) WITH CHECK (true);

-- Index untuk Sorting Leaderboard per Divisi per Minggu
CREATE INDEX IF NOT EXISTS idx_user_liga_weekly_leaderboard ON user_liga_weekly (week_start, division_id, xp_gained DESC);

COMMENT ON TABLE liga_divisions IS 'Tingkatan/Divisi liga mingguan Jawara-Jawa.';
COMMENT ON TABLE user_liga_weekly IS 'Tracking XP dan status liga masing-masing user dalam satu minggu khusus.';
