-- =====================================================
-- 005_create_musik.sql
-- Jawara-Jawa :: Tabel Musik & Tembang Macapat
-- (Opsional) Representasi database dari data/music.ts
-- Seed data ada di file: 009_seed_musik.sql
-- =====================================================

-- Tabel utama musik / tembang
CREATE TABLE IF NOT EXISTS musik (
    id         SERIAL      PRIMARY KEY,
    title      TEXT        NOT NULL,
    src        TEXT,        -- path audio utuh (mis. /tembang/megatruh.flac)
    image      TEXT,        -- path gambar pupuh (mis. /pupuh/megatruh.png)
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Tabel bait/lirik per tembang (hanya untuk tembang dengan lyrics array)
CREATE TABLE IF NOT EXISTS tembang_bait (
    id        SERIAL       PRIMARY KEY,
    musik_id  INT          NOT NULL REFERENCES musik(id) ON DELETE CASCADE,
    urutan    INT          NOT NULL,               -- urutan bait dalam tembang
    audio_line TEXT        NOT NULL,               -- URL audio per baris
    alt_text  TEXT,                               -- teks transliterasi
    notation  TEXT,                               -- notasi angka (mis. "7 2 2 2 3 3 3")
    lyrics    TEXT,                               -- lirik dengan pemisah suku kata
    UNIQUE (musik_id, urutan)
);

-- Index untuk join
CREATE INDEX IF NOT EXISTS idx_tembang_bait_musik_id
    ON tembang_bait (musik_id);

CREATE INDEX IF NOT EXISTS idx_tembang_bait_urutan
    ON tembang_bait (musik_id, urutan ASC);

-- View tembang lengkap dengan semua baitnya
CREATE OR REPLACE VIEW tembang_lengkap AS
SELECT
    m.id,
    m.title,
    m.src,
    m.image,
    m.created_at,
    COALESCE(
        jsonb_agg(
            jsonb_build_object(
                'id',         tb.urutan,
                'audioLine',  tb.audio_line,
                'altText',    tb.alt_text,
                'notation',   tb.notation,
                'lyrics',     tb.lyrics
            ) ORDER BY tb.urutan
        ) FILTER (WHERE tb.id IS NOT NULL),
        '[]'::jsonb
    ) AS lyrics
FROM musik m
LEFT JOIN tembang_bait tb ON tb.musik_id = m.id
GROUP BY m.id, m.title, m.src, m.image, m.created_at
ORDER BY m.id;

COMMENT ON TABLE musik IS 'Koleksi musik dan tembang macapat Jawa beserta metadata-nya.';
COMMENT ON TABLE tembang_bait IS 'Bait/lirik per tembang yang memiliki mode latihan nyanyian (karaoke-style).';
COMMENT ON VIEW tembang_lengkap IS 'View gabungan musik + bait dalam format JSON, kompatibel dengan MusicItem interface.';
