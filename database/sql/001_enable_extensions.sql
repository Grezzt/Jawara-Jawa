-- =====================================================
-- 001_enable_extensions.sql
-- Jawara-Jawa :: Enable PostgreSQL Extensions
-- Jalankan file ini PERTAMA sebelum file lainnya.
-- =====================================================

-- UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Crypto functions (gen_random_uuid sudah built-in di PG 13+, ini sebagai fallback)
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Confirm
SELECT extname, extversion FROM pg_extension
WHERE extname IN ('uuid-ossp', 'pgcrypto');
