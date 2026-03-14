-- =====================================================
-- 004_create_kosakata.sql
-- Jawara-Jawa :: Tabel Kosakata Jawa
-- (Opsional) Representasi database dari data/kosaKataJawa.ts
-- Seed data ada di file: 008_seed_kosakata.sql
-- =====================================================

-- Tabel utama kosakata
CREATE TABLE IF NOT EXISTS kosakata (
    id           TEXT        PRIMARY KEY,           -- contoh: "makan", "tidur", "datang"
    indo         TEXT        NOT NULL,              -- Bahasa Indonesia
    ngoko        TEXT        NOT NULL,              -- Bahasa Jawa Ngoko
    krama        TEXT        NOT NULL,              -- Bahasa Jawa Krama
    krama_inggil TEXT        NOT NULL,              -- Bahasa Jawa Krama Inggil
    image_url    TEXT,                             -- URL gambar ilustrasi (Cloudinary)
    created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Tabel audio per kosakata per tingkatan
CREATE TABLE IF NOT EXISTS kosakata_audio (
    id           UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
    kosakata_id  TEXT        NOT NULL REFERENCES kosakata(id) ON DELETE CASCADE,
    tingkatan    TEXT        NOT NULL CHECK (tingkatan IN ('indo', 'ngoko', 'krama', 'kramaInggil')),
    audio_url    TEXT        NOT NULL,
    UNIQUE (kosakata_id, tingkatan)
);

-- Index untuk join
CREATE INDEX IF NOT EXISTS idx_kosakata_audio_kosakata_id
    ON kosakata_audio (kosakata_id);

-- Index full-text search (Bahasa Indonesia)
CREATE INDEX IF NOT EXISTS idx_kosakata_indo
    ON kosakata USING gin (to_tsvector('simple', indo));

-- Index full-text search (Ngoko)
CREATE INDEX IF NOT EXISTS idx_kosakata_ngoko
    ON kosakata USING gin (to_tsvector('simple', ngoko));

-- View lengkap kosakata dengan semua audio (berguna untuk API)
CREATE OR REPLACE VIEW kosakata_lengkap AS
SELECT
    k.id,
    k.indo,
    k.ngoko,
    k.krama,
    k.krama_inggil,
    k.image_url,
    k.created_at,
    jsonb_object_agg(ka.tingkatan, ka.audio_url) AS audio
FROM kosakata k
LEFT JOIN kosakata_audio ka ON ka.kosakata_id = k.id
GROUP BY k.id, k.indo, k.ngoko, k.krama, k.krama_inggil, k.image_url, k.created_at;

COMMENT ON TABLE kosakata IS 'Kosakata Bahasa Jawa dengan 4 tingkatan: Indonesia, Ngoko, Krama, dan Krama Inggil.';
COMMENT ON TABLE kosakata_audio IS 'Audio pronunciation per kosakata per tingkatan bahasa.';
COMMENT ON VIEW kosakata_lengkap IS 'View gabungan kosakata + audio dalam format JSON, siap untuk API response.';
