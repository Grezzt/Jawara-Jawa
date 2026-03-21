-- =====================================================
-- 008_seed_kosakata.sql
-- Jawara-Jawa :: Seed Data Kosakata Bahasa Jawa
-- Sumber: data/kosaKataJawa.ts  (49 kata, 196 audio)
-- JALANKAN SETELAH: 004_create_kosakata.sql
-- =====================================================

-- INSERT KOSAKATA UTAMA
INSERT INTO kosakata (id, indo, ngoko, krama, krama_inggil, image_url) VALUES
('makan','Makan','Mangan','Nedha','Dhahar','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765039068/Gemini_Generated_Image_vc8gjmvc8gjmvc8g_rjkbye.png'),
('tidur','Tidur','Turu','Tilem','Sare','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765602759/Gemini_Generated_Image_di6eoedi6eoedi6e_qk8gwn.png'),
('datang','Datang','Teka','Dugi','Rawuh','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765094482/Gemini_Generated_Image_ajvd68ajvd68ajvd_resized_tb0nbv.png'),
('pulang','Pulang','Mulih','Wangsul','Kondur','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765039317/Gemini_Generated_Image_k7yd3sk7yd3sk7yd_jdghdh.png'),
('pergi','Pergi','Lunga','Kesah','Tindak','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765094399/Gemini_Generated_Image_dx6147dx6147dx61_resized_nmvsrn.png'),
('mendengar','Mendengar','Krungu','Mireng','Midhangetaken','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765093257/Gemini_Generated_Image_55q39q55q39q55q3_ovg7oo.png'),
('kamu','Kamu','Kowe','Sampeyan','Panjenengan','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765087271/Gemini_Generated_Image_z380c7z380c7z380_tkyfth.png'),
('mengambil','Mengambil','Njupuk','Mendhet','Mundhut','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765087360/Gemini_Generated_Image_wiwkevwiwkevwiwk_cckjup.png'),
('melihat','Melihat','Ndelok','Ningali','Mirsani','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765087442/Gemini_Generated_Image_nf5ffrnf5ffrnf5f_oikmrh.png'),
('hati','Hati','Ati','Manah','Penggalih','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765087515/Gemini_Generated_Image_cqbtrfcqbtrfcqbt_mcdw80.png'),
('bangun','Bangun','Tangi','Tangi','Wungu','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765087584/Gemini_Generated_Image_2us3122us3122us3_v3ousv.png'),
('mandi','Mandi','Adus','Adus','Siram','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765600266/Gemini_Generated_Image_6sg4h56sg4h56sg4_rjitpt.png'),
('panjang','Panjang','Dawa','Panjang','Panjang','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765087695/Gemini_Generated_Image_knckhoknckhoknck_wukurs.png'),
('badan','Badan','Awak','Badan','Salira','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765287042/Gemini_Generated_Image_ynei7jynei7jynei_q2oloi.png'),
('air','Air','Banyu','Toya','Toya','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765087827/Gemini_Generated_Image_ejzf80ejzf80ejzf_w36vio.png'),
('tanah','Tanah','Lemah','Siti','Siti','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765087886/Gemini_Generated_Image_64am0f64am0f64am_sboyu5.png'),
('padi','Padi','Pari','Pantun','Pantun','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765087937/Gemini_Generated_Image_h97frdh97frdh97f_wqgghw.png'),
('bata','Bata','Bata','Banon','Banon','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765088654/Gemini_Generated_Image_hh57a9hh57a9hh57_resized_vyvohd.png'),
('berani','Berani','Wani','Wantun','Wantun','https://res.cloudinary.com/drag95ahy/image/upload/v1765600391/Gemini_Generated_Image_yspy9eyspy9eyspy_sbtavv.png'),
('gula','Gula','Gula','Gendhis','Gendhis','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765088699/Gemini_Generated_Image_uqqzznuqqzznuqqz_resized.png'),
('anak','Anak','Anak','Yoga','Putra','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765088843/Gemini_Generated_Image_6r0qsj6r0qsj6r0q_resized.png'),
('bicara','Bicara','Ngomong','Matur','Ngendika','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765091484/Gemini_Generated_Image_86bbr086bbr086bb_resized.png'),
('laki-laki','Laki-laki','Lanang','Jaler','Kakung','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765091724/Gemini_Generated_Image_fpaxnufpaxnufpax_resized_mkuwho.png'),
('ikut','Ikut','Melu','Tumut','Dherek','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765091797/Gemini_Generated_Image_skxhymskxhymskxh_beg8wd.png'),
('jalan','Jalan','Dalan','Radosan','Margi','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765091920/Gemini_Generated_Image_xqkw1exqkw1exqkw_xiacv4.png'),
('minum','Minum','Ngombe','Nginum','Ngunjuk','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765091976/Gemini_Generated_Image_kz8ry0kz8ry0kz8r_eq9thh.png'),
('membeli','Membeli','Tuku','Tumbas','Pundhut','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765092243/Gemini_Generated_Image_1j8aug1j8aug1j8a_oaqkbc.png'),
('menyuruh','Menyuruh','Ngongkon','Ngengken','Ngutus','https://res.cloudinary.com/drag95ahy/image/upload/v1765600464/Gemini_Generated_Image_nuseznnuseznnuse_myny16.png'),
('rumah','Rumah','Omah','Griya','Dalem','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765092700/Gemini_Generated_Image_vudf7ovudf7ovudf_wo9jbi.png'),
('membawa','Membawa','Nggawa','Mbekta','Ngasta','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765092791/Gemini_Generated_Image_2fwmdm2fwmdm2fwm_dtk5mo.png'),
('baju','Baju','Klambi','Rasukan','Ageman','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765092917/Gemini_Generated_Image_vq0k8rvq0k8rvq0k_x6t8fn.png'),
('uang','Uang','Dhuwit','Yatra','Arta','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765092874/Gemini_Generated_Image_ibe1m8ibe1m8ibe1_wjrf91.png'),
('bersedia','Bersedia/Mau','Gelem','Purun','Kersa','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765093112/Gemini_Generated_Image_8nep6z8nep6z8nep_qf8h3d.png'),
('mata','Mata','Mata','Mripat','Soca','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765093217/Gemini_Generated_Image_cpyhj8cpyhj8cpyh_zcdpc0.png'),
('hidung','Hidung','Irung','Irung','Grana','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765093308/Gemini_Generated_Image_ko8wjnko8wjnko8w_enpzic.png'),
('telinga','Telinga','Kuping','Kuping','Talingan','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765093357/Gemini_Generated_Image_clsom7clsom7clso_vescza.png'),
('kepala','Kepala','Endhas','Sirah','Mustaka','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765093446/Gemini_Generated_Image_t7d5vbt7d5vbt7d5_mj8k6p.png'),
('rambut','Rambut','Rambut','Rambut','Rikma','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765093487/Gemini_Generated_Image_fj3i50fj3i50fj3i_nbpx66.png'),
('leher','Leher','Gulu','Gulu','Jangga','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765093732/Gemini_Generated_Image_5kjwwj5kjwwj5kjw_pofj24.png'),
('tangan','Tangan','Tangan','Tangan','Asta','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765287506/Gemini_Generated_Image_tjdbputjdbputjdb_xlunfc.png'),
('kaki','Kaki','Sikil','Suku','Sampeyan','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765093759/Gemini_Generated_Image_usw0ahusw0ahusw0_ev4e53.png'),
('jari','Jari','Driji','Driji','Racikan','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765600626/Gemini_Generated_Image_70uw6570uw6570uw_hwnywy.png'),
('mulut','Mulut','Cangkem','Tutuk','Tutuk','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765093911/Gemini_Generated_Image_tlfmbwtlfmbwtlfm_resized_ekyi3q.png'),
('garam','Garam','Uyah','Sarem','Sarem','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765094000/Gemini_Generated_Image_avub6aavub6aavub_resized_sxtopk.png'),
('beras','Beras','Beras','Uwos','Uwos','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765094025/Gemini_Generated_Image_pbw4a2pbw4a2pbw4_xecdtm.png'),
('perempuan','Perempuan','Wadon','Estri','Putri','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765094241/Gemini_Generated_Image_eal4uqeal4uqeal4_resized_e1x5ta.png'),
('duduk','Duduk','Lungguh','Lenggah','Pinarak','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765094288/Gemini_Generated_Image_xu5knsxu5knsxu5k_resized_b8gzo9.png'),
('pisang','Pisang','Gedhang','Pisang','Pisang','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765094331/Gemini_Generated_Image_d629nyd629nyd629_resized_glozry.png'),
('meminta','Meminta','Njaluk','Nyuwun','Nyuwun','https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765094634/Gemini_Generated_Image_2mpuoz2mpuoz2mpu_mhsxlq.png')
ON CONFLICT (id) DO NOTHING;
