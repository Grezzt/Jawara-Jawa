-- =====================================================
-- 009_seed_musik.sql
-- Jawara-Jawa :: Seed Data Musik & Tembang Macapat
-- Sumber: data/music.ts
-- JALANKAN SETELAH: 005_create_musik.sql
-- =====================================================

-- INSERT MUSIK
INSERT INTO musik (id, title, src, image) VALUES
(1, 'Tembang Gambuh', NULL, NULL),
(2, 'Tembang Pocung',  NULL, NULL),
(3, 'Tembang Megatruh', '/tembang/megatruh.flac', '/pupuh/megatruh.png'),
(4, 'Tembang Mijil',    '/tembang/mijil.flac',    '/pupuh/mijil.png'),
(5, 'Tembang Maskumambang', '/tembang/maskumambang.flac', '/pupuh/maskumambang.png'),
(6, 'Tembang Sinom',   '/tembang/sinom.flac',    '/pupuh/sinom.png')
ON CONFLICT (id) DO NOTHING;

-- INSERT TEMBANG BAIT - Gambuh (musik_id = 1)
INSERT INTO tembang_bait (musik_id, urutan, audio_line, alt_text, notation, lyrics) VALUES
(1, 1, 'https://res.cloudinary.com/drag95ahy/video/upload/v1765612060/gambuh_1_hml5og.mp3',
   'Sekar gambuh ping catur', '7 2 2 2 3 3 3', 'Se-kar gam-buh ping ca-tur'),
(1, 2, 'https://res.cloudinary.com/drag95ahy/video/upload/v1765612061/gambuh_2_xieyau.mp3',
   'Kang cinatur, polah kang kalantur', '3 2 7 6 6 7 2 2 7 23', 'Kang ci-na-tur, po-lah kang ka-lan-tur'),
(1, 3, 'https://res.cloudinary.com/drag95ahy/video/upload/v1765612062/gambuh_3_dx8kad.mp3',
   'Tanpa tutur katula tula katali', '6 5 3 6 6 6 6 7 5 6 5 3 2', 'Tan-pa tu-tur ka-tu-la tu-t-la ka-ta-li'),
(1, 4, 'https://res.cloudinary.com/drag95ahy/video/upload/v1765612063/gambuh_4_dsojmk.mp3',
   'Kadaluarsa katutuh', '5 6 6 6 7 5 6 7', 'Ka-da-lu-ar-sa ka-tu-tuh'),
(1, 5, 'https://res.cloudinary.com/drag95ahy/video/upload/v1765612059/gambah_5_smgh85.mp3',
   'Kapatuh pan dadi awon', '7 2 3 2 7 6 7 5 6', 'Ka-pa-tuh pan da-di a-won')
ON CONFLICT (musik_id, urutan) DO NOTHING;

-- INSERT TEMBANG BAIT - Pocung (musik_id = 2)
INSERT INTO tembang_bait (musik_id, urutan, audio_line, alt_text, notation, lyrics) VALUES
(2, 1, 'https://res.cloudinary.com/drag95ahy/video/upload/v1765612063/pocung_1_gcyyxf.mp3',
   'Ngelmu iku, kelakone kanthi laku', '6 6 5 3 1 1 1 2 6 6 5 3', 'Ngel mu i ku, ke la ko ne kan thi la ku'),
(2, 2, 'https://res.cloudinary.com/drag95ahy/video/upload/v1765612064/pocung_2_flkhgn.mp3',
   'Lekase lawan kas', '1 2 6 3 2 1', 'Le ka se la wan kas'),
(2, 3, 'https://res.cloudinary.com/drag95ahy/video/upload/v1765612065/pocung_3_ayvw2p.mp3',
   'Tegese kas, nyantosani', '1 2 1 3 2 1 21 6', 'Te ge se kas, nyan to sa ni'),
(2, 4, 'https://res.cloudinary.com/drag95ahy/video/upload/v1765612066/pocung_4_jmxdvz.mp3',
   'Setya budya, pangekese dur hangkara', '3 3 5 3 2 2 1 6, 3 56 3 2', 'Se tya bu dya, pa nge ke se dur hang ka ra')
ON CONFLICT (musik_id, urutan) DO NOTHING;

-- Verifikasi
SELECT m.title, COUNT(tb.id) AS jumlah_bait
FROM musik m
LEFT JOIN tembang_bait tb ON tb.musik_id = m.id
GROUP BY m.id, m.title
ORDER BY m.id;
