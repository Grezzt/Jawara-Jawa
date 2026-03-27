-- =====================================================
-- 014_create_tanding_history.sql
-- Jawara-Jawa :: Histori Pertandingan Tanding Jowo
-- Menyimpan riwayat match per user (AI, Solo, Multiplayer)
-- =====================================================

-- ─────────────────────────────────────────
-- Tabel: tanding_match_history
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS tanding_match_history (
    id              UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID        REFERENCES profiles(id) ON DELETE CASCADE,
    mode            TEXT        NOT NULL CHECK (mode IN ('ai', 'solo', 'multiplayer')),
    score           INT         NOT NULL DEFAULT 0,
    opponent_score  INT         NOT NULL DEFAULT 0,   -- 0 untuk solo mode
    total_questions INT         NOT NULL DEFAULT 5,
    result          TEXT        NOT NULL CHECK (result IN ('win', 'loss', 'draw', 'completed')),
    -- 'completed' untuk solo mode (tidak ada win/loss)
    xp_earned       INT         NOT NULL DEFAULT 0,
    played_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index untuk query histori per user
CREATE INDEX IF NOT EXISTS idx_tanding_history_user_id 
    ON tanding_match_history(user_id, played_at DESC);

-- Index untuk leaderboard tanding jowo
CREATE INDEX IF NOT EXISTS idx_tanding_history_mode 
    ON tanding_match_history(mode, played_at DESC);

-- RLS untuk tanding_match_history
ALTER TABLE tanding_match_history ENABLE ROW LEVEL SECURITY;

-- User hanya bisa lihat histori sendiri
DROP POLICY IF EXISTS "tanding_history_select_own" ON tanding_match_history;
CREATE POLICY "tanding_history_select_own" 
    ON tanding_match_history FOR SELECT 
    TO authenticated 
    USING (auth.uid() = user_id);

-- User bisa insert histori sendiri
DROP POLICY IF EXISTS "tanding_history_insert_own" ON tanding_match_history;
CREATE POLICY "tanding_history_insert_own" 
    ON tanding_match_history FOR INSERT 
    TO authenticated 
    WITH CHECK (auth.uid() = user_id);

-- Service role bisa semua (untuk multiplayer server-side)
DROP POLICY IF EXISTS "tanding_history_service_all" ON tanding_match_history;
CREATE POLICY "tanding_history_service_all" 
    ON tanding_match_history FOR ALL 
    TO service_role 
    USING (true);

-- ─────────────────────────────────────────
-- VIEW: tanding_leaderboard
-- Top pemain berdasarkan total win di Tanding Jowo (MULTIPLAYER MODE ONLY)
-- Solo dan AI modes disimpan di history tapi tidak masuk leaderboard
-- ─────────────────────────────────────────
DROP VIEW IF EXISTS tanding_leaderboard CASCADE;

CREATE VIEW tanding_leaderboard AS
SELECT 
    h.user_id,
    p.username,
    p.display_name,
    p.avatar_url,
    COUNT(*) FILTER (WHERE h.result = 'win' AND h.mode = 'multiplayer') AS total_wins,
    COUNT(*) FILTER (WHERE h.result = 'loss' AND h.mode = 'multiplayer') AS total_losses,
    COUNT(*) FILTER (WHERE h.result = 'draw' AND h.mode = 'multiplayer') AS total_draws,
    COUNT(*) FILTER (WHERE h.mode = 'multiplayer') AS total_matches,
    SUM(h.xp_earned) FILTER (WHERE h.mode = 'multiplayer') AS total_xp_from_tanding,
    ROUND(
        COUNT(*) FILTER (WHERE h.result = 'win' AND h.mode = 'multiplayer')::NUMERIC / 
        NULLIF(COUNT(*) FILTER (WHERE h.mode = 'multiplayer'), 0) * 100, 
        1
    ) AS win_rate,
    RANK() OVER (ORDER BY COUNT(*) FILTER (WHERE h.result = 'win' AND h.mode = 'multiplayer') DESC, SUM(h.xp_earned) FILTER (WHERE h.mode = 'multiplayer') DESC) AS rank
FROM 
    tanding_match_history h
JOIN profiles p ON h.user_id = p.id
WHERE h.mode = 'multiplayer'
GROUP BY 
    h.user_id, p.username, p.display_name, p.avatar_url
ORDER BY 
    total_wins DESC, total_xp_from_tanding DESC;

COMMENT ON TABLE tanding_match_history IS 'Riwayat pertandingan Tanding Jowo per user (AI, Solo, Multiplayer).';
COMMENT ON VIEW tanding_leaderboard IS 'Leaderboard Tanding Jowo berdasarkan total kemenangan.';
