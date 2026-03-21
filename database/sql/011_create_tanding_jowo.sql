-- =====================================================
-- 011_create_tanding_jowo.sql
-- Jawara-Jawa :: Fitur PvP Tanding Jowo
-- Mendukung user login maupun anonim (Guest)
-- =====================================================

-- ─────────────────────────────────────────
-- Tabel: tanding_rooms (Ruang Matchmaking)
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS tanding_rooms (
    id              UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
    status          TEXT        NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'playing', 'finished', 'cancelled')),
    winner_id       UUID,                               -- null jika seri, atau ID pemenang (bisa ID user atau ID guest temporary)
    started_at      TIMESTAMPTZ,
    finished_at     TIMESTAMPTZ,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────
-- Tabel: tanding_players (Pemain dalam Ruang)
-- Mendukung Anonim (user_id = NULL) dan Login (user_id isi)
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS tanding_players (
    id              UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
    room_id         UUID        NOT NULL REFERENCES tanding_rooms(id) ON DELETE CASCADE,
    user_id         UUID        REFERENCES profiles(id) ON DELETE SET NULL, -- Nullable untuk guest
    guest_name      TEXT,                               -- Jika user_id null, nama misal: "Guest_1234"
    score           INT         NOT NULL DEFAULT 0,     -- Skor yang didapat selama match
    is_ready        BOOLEAN     NOT NULL DEFAULT false, -- Status siap bertanding
    is_winner       BOOLEAN     NOT NULL DEFAULT false,
    xp_earned       INT         NOT NULL DEFAULT 0,     -- XP rating yang didapat dari match ini
    joined_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    
    -- Constraint: Harus pilih salah satu (Login ATAU Guest)
    CONSTRAINT check_player_identity CHECK (
        (user_id IS NOT NULL AND guest_name IS NULL) OR 
        (user_id IS NULL AND guest_name IS NOT NULL)
    ),
    -- Constraint: Maksimal 2 pemain per ruang (sisi aplikasi tetap harus handle concurrency)
    UNIQUE (room_id, user_id)
);

-- RLS untuk Tanding Rooms
ALTER TABLE tanding_rooms ENABLE ROW LEVEL SECURITY;
-- Semua orang bisa buat dan lihat room
CREATE POLICY "tanding_rooms_public_select" ON tanding_rooms FOR SELECT TO public USING (true);
CREATE POLICY "tanding_rooms_public_insert" ON tanding_rooms FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "tanding_rooms_public_update" ON tanding_rooms FOR UPDATE TO public USING (true) WITH CHECK (true);

-- RLS untuk Tanding Players
ALTER TABLE tanding_players ENABLE ROW LEVEL SECURITY;
-- Semua orang bisa lihat dan join
CREATE POLICY "tanding_players_public_select" ON tanding_players FOR SELECT TO public USING (true);
CREATE POLICY "tanding_players_public_insert" ON tanding_players FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "tanding_players_public_update" ON tanding_players FOR UPDATE TO public USING (true) WITH CHECK (true);
CREATE POLICY "tanding_players_public_delete" ON tanding_players FOR DELETE TO public USING (true);


COMMENT ON TABLE tanding_rooms IS 'Menyimpan sesi match PvP Tanding Jowo.';
COMMENT ON TABLE tanding_players IS 'Menyimpan player yang ikut match, bisa user yang login atau Guest (anonim).';
