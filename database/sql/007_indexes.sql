-- =====================================================
-- 007_indexes.sql
-- Jawara-Jawa :: Additional Indexes untuk Performa
-- (Index dasar sudah dibuat di file create masing-masing)
-- =====================================================

-- Ini file untuk index tambahan yang bersifat query-specific.
-- Analisis query paling umum di aplikasi:
-- 1. certificates: select all ordered by created_at DESC
-- 2. certificates: select by id (UUID lookup) — sudah ada via PK
-- 3. njawi_look: select by id (UUID lookup) — sudah ada via PK
-- 4. njawi_look: select by slug — sudah ada via UNIQUE index
-- 5. njawi_look: select all ordered by created_at DESC

-- Composite index untuk njawi_look gallery (id + created_at)
CREATE INDEX IF NOT EXISTS idx_njawi_look_id_created
    ON njawi_look (id, created_at DESC);

-- Index GIN untuk pencarian teks kosakata (multi-column)
CREATE INDEX IF NOT EXISTS idx_kosakata_multi_search
    ON kosakata USING gin (
        (to_tsvector('simple', indo) ||
         to_tsvector('simple', ngoko) ||
         to_tsvector('simple', krama) ||
         to_tsvector('simple', krama_inggil))
    );

-- Statistik untuk query planner
ANALYZE certificates;
ANALYZE njawi_look;
ANALYZE kosakata;
ANALYZE kosakata_audio;
ANALYZE musik;
ANALYZE tembang_bait;
