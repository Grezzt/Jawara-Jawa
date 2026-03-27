-- =====================================================
-- 018_update_tanding_leaderboard_with_title.sql
-- Jawara-Jawa :: Update Tanding Leaderboard untuk Jawara Title
-- Update view tanding_leaderboard untuk include title column dari profiles
-- JALANKAN SETELAH: 014_create_tanding_history.sql dan 017_add_title_to_profiles.sql
-- =====================================================

-- Drop existing view if it exists
DROP VIEW IF EXISTS tanding_leaderboard CASCADE;

-- Recreate view dengan title column
DO $$
BEGIN
    -- Check if tanding_match_history table exists
    IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'tanding_match_history') THEN
        EXECUTE '
        CREATE OR REPLACE VIEW tanding_leaderboard AS
        SELECT 
            h.user_id,
            p.username,
            p.display_name,
            p.avatar_url,
            p.title,
            COUNT(*) FILTER (WHERE h.result = ''win'') AS total_wins,
            COUNT(*) FILTER (WHERE h.result = ''loss'') AS total_losses,
            COUNT(*) FILTER (WHERE h.result = ''draw'') AS total_draws,
            COUNT(*) AS total_matches,
            SUM(h.xp_earned) AS total_xp_from_tanding,
            ROUND(
                COUNT(*) FILTER (WHERE h.result = ''win'')::NUMERIC / 
                NULLIF(COUNT(*) FILTER (WHERE h.mode != ''solo''), 0) * 100, 
                1
            ) AS win_rate,
            RANK() OVER (ORDER BY COUNT(*) FILTER (WHERE h.result = ''win'') DESC, SUM(h.xp_earned) DESC) AS rank
        FROM 
            tanding_match_history h
        JOIN profiles p ON h.user_id = p.id
        GROUP BY 
            h.user_id, p.username, p.display_name, p.avatar_url, p.title
        ORDER BY 
            total_wins DESC, total_xp_from_tanding DESC
        ';
    ELSE
        RAISE NOTICE ''Table tanding_match_history does not exist. Migration 014 must be run first.'';
    END IF;
END $$;

COMMENT ON VIEW tanding_leaderboard IS 'Leaderboard Tanding Jowo berdasarkan total kemenangan dengan title support.';
