-- =====================================================
-- 013_create_leaderboards_views.sql
-- Jawara-Jawa :: Views untuk mempermudah query Leaderboard API
-- =====================================================

-- ─────────────────────────────────────────
-- VIEW: global_leaderboard
-- Menampilkan Top Player sepanjang masa (berdasarkan total XP di profiles)
-- ─────────────────────────────────────────
CREATE OR REPLACE VIEW global_leaderboard AS
SELECT 
    p.id AS user_id,
    p.username,
    p.display_name,
    p.avatar_url,
    p.total_xp,
    u_liga.division_id,
    div.name AS division_name,
    div.icon AS division_icon,
    div.color_hex AS division_color,
    RANK() OVER (ORDER BY p.total_xp DESC) as rank
FROM 
    profiles p
-- Mengambil data divisi pada minggu ini
LEFT JOIN user_liga_weekly u_liga 
    ON p.id = u_liga.user_id AND u_liga.week_start = DATE_TRUNC('week', CURRENT_DATE)::DATE
LEFT JOIN liga_divisions div 
    ON u_liga.division_id = div.id
WHERE 
    p.total_xp > 0
ORDER BY 
    p.total_xp DESC;

-- ─────────────────────────────────────────
-- VIEW: weekly_liga_leaderboard
-- Menampilkan klasemen liga mingguan HANYA untuk minggu yang sedang berjalan, dibagi per divisi
-- ─────────────────────────────────────────
CREATE OR REPLACE VIEW weekly_liga_leaderboard AS
SELECT 
    uw.id AS record_id,
    uw.user_id,
    p.username,
    p.display_name,
    p.avatar_url,
    uw.division_id,
    div.name AS division_name,
    div.icon AS division_icon,
    uw.week_start,
    uw.xp_gained AS weekly_xp,
    uw.matches_played,
    uw.matches_won,
    -- Rank di-reset per divisi
    RANK() OVER (PARTITION BY uw.division_id ORDER BY uw.xp_gained DESC) as division_rank
FROM 
    user_liga_weekly uw
JOIN profiles p ON uw.user_id = p.id
JOIN liga_divisions div ON uw.division_id = div.id
WHERE 
    -- Ambil hanya data minggu ini (mulai dari senin)
    uw.week_start = DATE_TRUNC('week', CURRENT_DATE)::DATE
ORDER BY 
    uw.division_id DESC, uw.xp_gained DESC;


COMMENT ON VIEW global_leaderboard IS 'Leaderboard sepanjang masa berdasarkan akumulasi total XP.';
COMMENT ON VIEW weekly_liga_leaderboard IS 'Leaderboard mingguan terpisah untuk setiap divisi liga (Sura, Baya, Jawara, dll).';
