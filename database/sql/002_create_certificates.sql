-- =====================================================
-- 002_create_certificates.sql
-- Jawara-Jawa :: Tabel Certificates
-- Menggantikan Mongoose model: models/Certificate.ts
-- =====================================================

CREATE TABLE IF NOT EXISTS certificates (
    id              UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
    nama            TEXT        NOT NULL,
    gambar_url      TEXT        NOT NULL,
    gambar_public_id TEXT       NOT NULL,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Trigger: auto-update `updated_at`
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER trigger_certificates_updated_at
    BEFORE UPDATE ON certificates
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Index untuk sort by created_at (paling umum dipakai)
CREATE INDEX IF NOT EXISTS idx_certificates_created_at
    ON certificates (created_at DESC);

-- Index pencarian by nama
CREATE INDEX IF NOT EXISTS idx_certificates_nama
    ON certificates (nama);

COMMENT ON TABLE certificates IS 'Menyimpan sertifikat yang digenerate user setelah menyelesaikan quiz Pepak Battle.';
COMMENT ON COLUMN certificates.nama IS 'Nama penerima sertifikat.';
COMMENT ON COLUMN certificates.gambar_url IS 'URL gambar sertifikat di Cloudinary.';
COMMENT ON COLUMN certificates.gambar_public_id IS 'Public ID Cloudinary untuk keperluan update/delete.';
