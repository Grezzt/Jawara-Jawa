-- =====================================================
-- 003_create_njawi_look.sql
-- Jawara-Jawa :: Tabel Njawi Look
-- Menggantikan Mongoose model: models/NjawiLook.ts
-- =====================================================

CREATE TABLE IF NOT EXISTS njawi_look (
    id               UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
    slug             TEXT        NOT NULL UNIQUE,
    image_url        TEXT        NOT NULL,
    image_public_id  TEXT        NOT NULL,
    created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Trigger: auto-update `updated_at`
-- (Fungsi update_updated_at_column sudah dibuat di 002_create_certificates.sql)
CREATE OR REPLACE TRIGGER trigger_njawi_look_updated_at
    BEFORE UPDATE ON njawi_look
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Index slug (unique constraint sudah membuatkan index, ini eksplisit)
CREATE UNIQUE INDEX IF NOT EXISTS idx_njawi_look_slug
    ON njawi_look (slug);

-- Index untuk sort by created_at
CREATE INDEX IF NOT EXISTS idx_njawi_look_created_at
    ON njawi_look (created_at DESC);

COMMENT ON TABLE njawi_look IS 'Menyimpan foto pengguna yang diproses AI (Virtual Try-On Jawa) untuk fitur Njawi Look.';
COMMENT ON COLUMN njawi_look.slug IS 'Slug unik untuk identifikasi entri, lowercase, dipakai di URL.';
COMMENT ON COLUMN njawi_look.image_url IS 'URL gambar hasil generate AI di Cloudinary.';
COMMENT ON COLUMN njawi_look.image_public_id IS 'Public ID Cloudinary untuk keperluan update/delete.';
