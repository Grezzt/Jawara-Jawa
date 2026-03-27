-- =====================================================
-- 016_create_pepak_battle_history.sql
-- Jawara-Jawa :: Pepak Battle Game History
-- Menyimpan riwayat permainan Pepak Battle per user
-- =====================================================

-- ─────────────────────────────────────────
-- Tabel: pepak_battle_history
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS pepak_battle_history (
    id              UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID        REFERENCES profiles(id) ON DELETE CASCADE,
    score           INT         NOT NULL DEFAULT 0,        -- Skor yang didapat
    total_questions INT         NOT NULL DEFAULT 5,        -- Jumlah soal
    difficulty      TEXT        DEFAULT 'normal',          -- Level kesulitan
    passed          BOOLEAN     NOT NULL DEFAULT false,    -- true jika score >= 7 (70%)
    xp_earned       INT         NOT NULL DEFAULT 0,        -- XP yang diterima dari permainan
    played_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    
    CONSTRAINT check_score CHECK (score >= 0 AND score <= total_questions)
);

-- Index untuk query histori per user (sorting by date)
CREATE INDEX IF NOT EXISTS idx_pepak_history_user_id 
    ON pepak_battle_history(user_id, played_at DESC);

-- Index untuk leaderboard (sorting by score & date)
CREATE INDEX IF NOT EXISTS idx_pepak_history_score 
    ON pepak_battle_history(user_id, score DESC, played_at DESC);

-- ─────────────────────────────────────────
-- VIEW: pepak_battle_leaderboard
-- Top pemain berdasarkan rata-rata score & total kemenangan
-- ─────────────────────────────────────────
CREATE OR REPLACE VIEW pepak_battle_leaderboard AS
SELECT 
    h.user_id,
    p.username,
    p.display_name,
    p.avatar_url,
    COUNT(*) AS total_plays,
    COUNT(*) FILTER (WHERE h.passed) AS total_wins,
    ROUND(AVG(h.score)::NUMERIC, 2) AS avg_score,
    MAX(h.score) AS highest_score,
    COUNT(*) FILTER (WHERE h.passed)::NUMERIC / NULLIF(COUNT(*), 0) * 100 AS win_rate,
    SUM(h.xp_earned) AS total_xp_from_pepak,
    MAX(h.played_at) AS last_played,
    RANK() OVER (
        ORDER BY 
            COUNT(*) FILTER (WHERE h.passed) DESC,
            ROUND(AVG(h.score)::NUMERIC, 2) DESC,
            SUM(h.xp_earned) DESC
    ) AS rank
FROM 
    pepak_battle_history h
JOIN profiles p ON h.user_id = p.id
WHERE 
    h.played_at IS NOT NULL
GROUP BY 
    h.user_id, p.username, p.display_name, p.avatar_url
ORDER BY 
    rank ASC;

-- RLS untuk pepak_battle_history
ALTER TABLE pepak_battle_history ENABLE ROW LEVEL SECURITY;

-- User hanya bisa lihat histori sendiri
CREATE POLICY "pepak_history_select_own" 
    ON pepak_battle_history FOR SELECT 
    TO authenticated 
    USING (auth.uid() = user_id);

-- User bisa insert histori sendiri
CREATE POLICY "pepak_history_insert_own" 
    ON pepak_battle_history FOR INSERT 
    TO authenticated 
    WITH CHECK (auth.uid() = user_id);

-- Service role bisa semua (untuk backend operations)
CREATE POLICY "pepak_history_service_all" 
    ON pepak_battle_history FOR ALL 
    TO service_role 
    USING (true);

-- Public dapat membaca leaderboard
CREATE POLICY "pepak_history_anon_select" 
    ON pepak_battle_history FOR SELECT 
    TO anon 
    USING (false);  -- Guest tidak bisa lihat detail, hanya leaderboard view

COMMENT ON TABLE pepak_battle_history IS 'Riwayat permainan Pepak Battle per user.';
COMMENT ON VIEW pepak_battle_leaderboard IS 'Leaderboard Pepak Battle berdasarkan total kemenangan, rata-rata score, dan XP earned.';
