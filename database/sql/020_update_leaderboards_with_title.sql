-- =====================================================
-- 020_update_leaderboards_with_title.sql
-- Jawara-Jawa :: Update Leaderboard Views dengan Title
-- JALANKAN SETELAH: 017_add_title_to_profiles.sql
-- =====================================================

-- Update pepak_battle_leaderboard view untuk include title column
DROP VIEW IF EXISTS pepak_battle_leaderboard CASCADE;

CREATE OR REPLACE VIEW pepak_battle_leaderboard AS
SELECT 
    h.user_id,
    p.username,
    p.display_name,
    p.avatar_url,
    p.title,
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
    h.user_id, p.username, p.display_name, p.avatar_url, p.title
ORDER BY 
    rank ASC;

-- Update tanding_leaderboard view dengan title column (dengan safeguard)
-- Only create if tanding_match_history table exists
-- IMPORTANT: Only counts MULTIPLAYER matches for leaderboard rankings
-- Solo dan AI modes disimpan di history tapi tidak masuk leaderboard
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'tanding_match_history') THEN
        EXECUTE 'DROP VIEW IF EXISTS tanding_leaderboard CASCADE';
        
        EXECUTE '
        CREATE VIEW tanding_leaderboard AS
        SELECT 
            h.user_id,
            p.username,
            p.display_name,
            p.avatar_url,
            p.title,
            COUNT(*) FILTER (WHERE h.result = ''win'' AND h.mode = ''multiplayer'') AS total_wins,
            COUNT(*) FILTER (WHERE h.result = ''loss'' AND h.mode = ''multiplayer'') AS total_losses,
            COUNT(*) FILTER (WHERE h.result = ''draw'' AND h.mode = ''multiplayer'') AS total_draws,
            COUNT(*) FILTER (WHERE h.mode = ''multiplayer'') AS total_matches,
            SUM(h.xp_earned) FILTER (WHERE h.mode = ''multiplayer'') AS total_xp_from_tanding,
            ROUND(
                COUNT(*) FILTER (WHERE h.result = ''win'' AND h.mode = ''multiplayer'')::NUMERIC / 
                NULLIF(COUNT(*) FILTER (WHERE h.mode = ''multiplayer''), 0) * 100, 
                1
            ) AS win_rate,
            RANK() OVER (ORDER BY COUNT(*) FILTER (WHERE h.result = ''win'' AND h.mode = ''multiplayer'') DESC, SUM(h.xp_earned) FILTER (WHERE h.mode = ''multiplayer'') DESC) AS rank
        FROM 
            tanding_match_history h
        JOIN profiles p ON h.user_id = p.id
        WHERE h.mode = ''multiplayer''
        GROUP BY 
            h.user_id, p.username, p.display_name, p.avatar_url, p.title
        ORDER BY 
            total_wins DESC, total_xp_from_tanding DESC
        ';
    ELSE
        RAISE WARNING 'Table tanding_match_history does not exist. Migration 014 must be run before this. Skipping tanding_leaderboard update.';
    END IF;
END $$;

COMMENT ON VIEW pepak_battle_leaderboard IS 'Leaderboard Pepak Battle berdasarkan total kemenangan, rata-rata score, dan XP earned - dengan title support.';
COMMENT ON VIEW tanding_leaderboard IS 'Leaderboard Tanding Jowo berdasarkan total kemenangan - dengan title support.';
