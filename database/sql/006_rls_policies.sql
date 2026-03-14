-- =====================================================
-- 006_rls_policies.sql
-- Jawara-Jawa :: Row Level Security (RLS) Policies
-- Jalankan SETELAH semua tabel dibuat.
-- =====================================================

-- =====================================================
-- CERTIFICATES
-- =====================================================
ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;

-- Semua orang bisa baca (public read)
CREATE POLICY "certificates_select_public"
    ON certificates
    FOR SELECT
    TO anon, authenticated
    USING (true);

-- Hanya service role / authenticated yang bisa insert
CREATE POLICY "certificates_insert_service"
    ON certificates
    FOR INSERT
    TO authenticated, service_role
    WITH CHECK (true);

-- Hanya service role yang bisa update
CREATE POLICY "certificates_update_service"
    ON certificates
    FOR UPDATE
    TO service_role
    USING (true)
    WITH CHECK (true);

-- Hanya service role yang bisa delete
CREATE POLICY "certificates_delete_service"
    ON certificates
    FOR DELETE
    TO service_role
    USING (true);

-- =====================================================
-- NJAWI LOOK
-- =====================================================
ALTER TABLE njawi_look ENABLE ROW LEVEL SECURITY;

-- Semua orang bisa baca (public read)
CREATE POLICY "njawi_look_select_public"
    ON njawi_look
    FOR SELECT
    TO anon, authenticated
    USING (true);

-- Hanya service role yang bisa insert (dihandle server-side)
CREATE POLICY "njawi_look_insert_service"
    ON njawi_look
    FOR INSERT
    TO authenticated, service_role
    WITH CHECK (true);

-- Hanya service role yang bisa update
CREATE POLICY "njawi_look_update_service"
    ON njawi_look
    FOR UPDATE
    TO service_role
    USING (true)
    WITH CHECK (true);

-- Hanya service role yang bisa delete
CREATE POLICY "njawi_look_delete_service"
    ON njawi_look
    FOR DELETE
    TO service_role
    USING (true);

-- =====================================================
-- KOSAKATA (jika menggunakan DB)
-- =====================================================
ALTER TABLE kosakata ENABLE ROW LEVEL SECURITY;

CREATE POLICY "kosakata_select_public"
    ON kosakata FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "kosakata_write_service"
    ON kosakata FOR ALL TO service_role USING (true) WITH CHECK (true);

ALTER TABLE kosakata_audio ENABLE ROW LEVEL SECURITY;

CREATE POLICY "kosakata_audio_select_public"
    ON kosakata_audio FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "kosakata_audio_write_service"
    ON kosakata_audio FOR ALL TO service_role USING (true) WITH CHECK (true);

-- =====================================================
-- MUSIK (jika menggunakan DB)
-- =====================================================
ALTER TABLE musik ENABLE ROW LEVEL SECURITY;

CREATE POLICY "musik_select_public"
    ON musik FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "musik_write_service"
    ON musik FOR ALL TO service_role USING (true) WITH CHECK (true);

ALTER TABLE tembang_bait ENABLE ROW LEVEL SECURITY;

CREATE POLICY "tembang_bait_select_public"
    ON tembang_bait FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "tembang_bait_write_service"
    ON tembang_bait FOR ALL TO service_role USING (true) WITH CHECK (true);
