# 🗃️ Database — Jawara-Jawa Supabase Setup

Panduan lengkap untuk setup database Supabase pada aplikasi **Jawara-Jawa**.  
Database ini menggantikan MongoDB yang digunakan sebelumnya.

---

## Struktur Folder

```
database/
└── sql/
    ├── 001_enable_extensions.sql      # Enable UUID extension
    ├── 002_create_certificates.sql    # Tabel sertifikasi quiz
    ├── 003_create_njawi_look.sql      # Tabel virtual try-on AI
    ├── 004_create_kosakata.sql        # Tabel kosakata + audio + view
    ├── 005_create_musik.sql           # Tabel musik & tembang macapat
    ├── 006_rls_policies.sql           # Row Level Security
    ├── 007_indexes.sql                # Optimasi indexes
    ├── 008_seed_kosakata.sql          # Seed 49 kosakata
    ├── 008b_seed_kosakata_audio.sql   # Seed 196 audio entries
    └── 009_seed_musik.sql             # Seed Tembang Gambuh & Pocung
```

---

## Langkah Setup

### 1. Buat Project Supabase

1. Buka [supabase.com](https://supabase.com) → **New Project**
2. Isi nama project, password database, dan pilih region (disarankan: **Southeast Asia - Singapore**)
3. Tunggu project selesai dibuat (~2 menit)

### 2. Dapatkan API Keys

Buka **Project Settings → API**:

| Key | Gunakan untuk |
|-----|---------------|
| **Project URL** | `NEXT_PUBLIC_SUPABASE_URL` |
| **anon (public)** | `NEXT_PUBLIC_SUPABASE_ANON_KEY` |
| **service_role (secret)** | `SUPABASE_SERVICE_ROLE_KEY` ⚠️ Jaga kerahasiaan! |

### 3. Setup Environment Variables

Salin `.env.local.example` menjadi `.env.local`:

```bash
cp .env.local.example .env.local
```

Isi nilai Supabase di `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
```

### 4. Jalankan SQL Migrations

Buka **SQL Editor** di dashboard Supabase, kemudian jalankan file SQL **secara berurutan**:

> ⚠️ **Urutan sangat penting!** Jangan lewatkan satu file pun.

| Urutan | File | Fungsi |
|--------|------|--------|
| 1 | `001_enable_extensions.sql` | Enable UUID & pgcrypto |
| 2 | `002_create_certificates.sql` | Buat tabel certificates |
| 3 | `003_create_njawi_look.sql` | Buat tabel njawi_look |
| 4 | `004_create_kosakata.sql` | Buat tabel kosakata + audio + view |
| 5 | `005_create_musik.sql` | Buat tabel musik + tembang |
| 6 | `006_rls_policies.sql` | Setup Row Level Security |
| 7 | `007_indexes.sql` | Tambah indexes |
| 8 | `008_seed_kosakata.sql` | *(Opsional)* Seed 49 kosakata |
| 9 | `008b_seed_kosakata_audio.sql` | *(Opsional)* Seed 196 audio |
| 10 | `009_seed_musik.sql` | *(Opsional)* Seed data musik |
| 11 | `010_create_profiles.sql` | Buat tabel profiles + auth trigger |
| 12 | `011_create_tanding_jowo.sql` | Buat tabel tanding jowo |
| 13 | `012_create_liga_mingguan.sql` | Buat tabel liga mingguan |
| 14 | `013_create_leaderboards_views.sql` | Buat views untuk leaderboard |
| 15 | `014_create_tanding_history.sql` | Buat tabel history tanding jowo |
| 16 | `015_auth_username_setup.sql` | Setup username input saat signup |
| 17 | `016_create_pepak_battle_history.sql` | **BARU** - Pepak battle history & basic leaderboard (tanpa title) |
| 18 | `017_add_title_to_profiles.sql` | **BARU** - Tambah kolom title untuk Jawara Jawa |
| 19 | `019_create_increment_xp_function.sql` | **BARU** - Create RPC function increment_user_xp |
| 20 | `020_update_leaderboards_with_title.sql` | **BARU** - Update leaderboards dengan title (Pepak + Tanding) |

**Cara menjalankan di SQL Editor:**
1. Buka **SQL Editor** (ikon terminal di sidebar kiri)
2. Klik **New query**
3. Copy-paste isi file SQL
4. Klik **Run** (atau tekan `Ctrl+Enter`)
5. Pastikan tidak ada error, lanjut ke file berikutnya

> 📝 **Catatan:** File 008, 008b, dan 009 adalah **opsional**. Data kosakata dan musik juga sudah tersedia secara statis di `data/kosaKataJawa.ts` dan `data/music.ts` — tidak perlu dimigrasi ke database jika tidak ingin.

---

## 👑 Jawara Jawa Title System (v2.0)

**NEW:** Sistem gelar "Jawara Jawa" untuk pemain terbaik di Pepak Battle dan Tanding Jowo!

### Dependencies & Migration Order
Untuk mengaktifkan fitur ini, pastikan migrate **dalam urutan ini**:

```
016_create_pepak_battle_history.sql    (Pepak Battle history - NO title yet)
  ↓ Requires 010 (profiles)
  
017_add_title_to_profiles.sql          (Tambah kolom title ke profiles!)
  ↓ Requires 010
  
019_create_increment_xp_function.sql   (RPC function untuk XP)
  ↓ Can run anytime after 010
  
020_update_leaderboards_with_title.sql (Update BOTH leaderboards dengan title)
  ↓ Requires 016 + 017 + 014 (tanding_match_history)
```

### Urutan Eksekusi di Supabase
1. Run 016 (Pepak Battle history) → ✅ OK, no title column needed
2. Run 017 (Add title column)    → ✅ OK, adds title to profiles
3. Run 019 (XP function)         → ✅ OK, helper function
4. Run 020 (Update views)        → ✅ OK, now title exists!

> ⚠️ **PENTING:** Jangan jalankan 020 sebelum 017! Migration 017 harus selesai dulu agar kolom title tersedia.

### Fitur
- 🏆 **Leaderboard Otomatis**: Top players di Pepak Battle dan Tanding Jowo
- 👑 **Title "Jawara Jawa"**: Diberikan ke player dengan wins terbanyak
- 💾 **Game History**: Semua game disimpan ke database (hanya untuk login users)
- ⚡ **XP System**: Earn XP setiap bermain, ada bonus untuk win/perfect score
- 🎯 **Title Display**: Gelar ditampilkan di profile dan leaderboard

---

```bash
npm install
# atau
bun install
```

Package `@supabase/supabase-js` akan terinstall otomatis (sudah ada di `package.json`).

### 6. Jalankan Aplikasi

```bash
npm run dev
```

---

## Schema Database

### `certificates`
Menyimpan sertifikat yang digenerate user setelah menyelesaikan **Pepak Battle** quiz.

```sql
id              UUID        PRIMARY KEY
nama            TEXT        NOT NULL          -- nama penerima
gambar_url      TEXT        NOT NULL          -- URL gambar di Cloudinary
gambar_public_id TEXT       NOT NULL          -- Public ID Cloudinary
created_at      TIMESTAMPTZ DEFAULT NOW()
updated_at      TIMESTAMPTZ DEFAULT NOW()
```

**API Endpoints:**
- `POST /api/certificate` — buat sertifikat baru
- `GET /api/certificate` — ambil semua sertifikat
- `GET /api/certificate/[id]` — ambil sertifikat by ID

---

### `njawi_look`
Menyimpan foto pengguna yang diproses AI untuk fitur **Virtual Try-On Jawa**.

```sql
id               UUID        PRIMARY KEY
slug             TEXT        UNIQUE NOT NULL   -- identifier unik
image_url        TEXT        NOT NULL          -- URL hasil AI
image_public_id  TEXT        NOT NULL          -- Public ID Cloudinary
created_at       TIMESTAMPTZ DEFAULT NOW()
updated_at       TIMESTAMPTZ DEFAULT NOW()
```

**API Endpoints:**
- `POST /api/njawi-look` — upload gambar manual
- `POST /api/njawi-look/generate` — generate dengan Vertex AI
- `GET /api/njawi-look` — ambil semua entries
- `GET /api/njawi-look/[id]` — ambil by ID
- `PUT /api/njawi-look/[id]` — update entry
- `DELETE /api/njawi-look/[id]` — hapus entry + Cloudinary

---

### `kosakata` + `kosakata_audio` *(Opsional)*
Tabel opsional untuk kosakata Jawa. Data ini saat ini sudah tersedia di `data/kosaKataJawa.ts` tanpa perlu fetch database.

```sql
-- kosakata
id           TEXT    PK           -- "makan", "tidur", dst
indo         TEXT    NOT NULL
ngoko        TEXT    NOT NULL
krama        TEXT    NOT NULL
krama_inggil TEXT    NOT NULL
image_url    TEXT

-- kosakata_audio
kosakata_id  TEXT    →kosakata.id
tingkatan    TEXT    CHECK IN ('indo','ngoko','krama','kramaInggil')
audio_url    TEXT    NOT NULL
```

**View:** `kosakata_lengkap` — gabungan kosakata + audio dalam format JSON.

---

### `musik` + `tembang_bait` *(Opsional)*
Tabel opsional untuk data musik. Saat ini tersedia di `data/music.ts`.

---

## Row Level Security (RLS)

| Tabel | anon | authenticated | service_role |
|-------|------|---------------|--------------|
| `certificates` | SELECT | SELECT, INSERT | ALL |
| `njawi_look` | SELECT | SELECT, INSERT | ALL |
| `kosakata` | SELECT | SELECT | ALL |
| `musik` | SELECT | SELECT | ALL |

API routes menggunakan **`supabaseAdmin`** (service_role) sehingga bisa bypass RLS — ini aman karena hanya dijalankan di server.

---

## Troubleshooting

### Error: `Missing NEXT_PUBLIC_SUPABASE_URL`
→ Pastikan `.env.local` sudah dibuat dan memiliki nilai yang benar.

### Error: `PGRST116` (not found)
→ Row tidak ditemukan di database. Pastikan ID yang digunakan valid (UUID format).

### Error: RLS violation
→ Pastikan API routes menggunakan `supabaseAdmin` (service role), bukan `supabase` (anon).

### Error saat menjalankan SQL
→ Pastikan menjalankan file SQL **sesuai urutan**. File `006_rls_policies.sql` membutuhkan semua tabel sudah ada.
