-- =====================================================
-- 019_create_increment_xp_function.sql
-- Jawara-Jawa :: RPC Function untuk Increment User XP
-- Digunakan oleh API endpoints setelah game selesai
-- =====================================================

-- Drop existing policy if exists
DROP POLICY IF EXISTS "increment_xp_authenticated" ON profiles;

-- Function untuk atomic increment total_xp user
CREATE OR REPLACE FUNCTION increment_user_xp(uid UUID, amount INT)
RETURNS TABLE(id UUID, total_xp INT) AS $$
BEGIN
    RETURN QUERY
    UPDATE profiles
    SET total_xp = COALESCE(total_xp, 0) + amount
    WHERE id = uid
    RETURNING profiles.id, profiles.total_xp;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Ijinkan semua authenticated user untuk call RPC ini
CREATE POLICY "increment_xp_authenticated"
    ON profiles
    USING (auth.uid() IS NOT NULL);

COMMENT ON FUNCTION increment_user_xp(UUID, INT) IS 'Atomically increment total_xp untuk user. Digunakan after game ends untuk konsistensi data.';
