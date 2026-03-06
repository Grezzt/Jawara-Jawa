// @/data/kosaKataJawa.ts
export type Tingkatan = "indo" | "ngoko" | "krama" | "kramaInggil";

export type KataJawa = {
  id: string;
  indo: string;
  ngoko: string;
  krama: string;
  kramaInggil: string;
  imageUrl: string;
  audio: {
    indo: string;
    ngoko: string;
    krama: string;
    kramaInggil: string;
  };
};

export const KOSAKATA: KataJawa[] = [
  {
    id: "makan",
    indo: "Makan",
    ngoko: "Mangan",
    krama: "Nedha",
    kramaInggil: "Dhahar",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765039068/Gemini_Generated_Image_vc8gjmvc8gjmvc8g_rjkbye.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189705/makan_prxfsu.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189685/mangan_zhg5k1.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189628/nedha_ivn9c7.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189657/dhahar_kfn4lr.mp4",
    },
  },
  {
    id: "tidur",
    indo: "Tidur",
    ngoko: "Turu",
    krama: "Tilem",
    kramaInggil: "Sare",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765602759/Gemini_Generated_Image_di6eoedi6eoedi6e_qk8gwn.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189719/tidur_n6k2x1.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189691/turu_aqeyuq.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189644/tilem_fu2ahh.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189670/sare_ewcqan.mp4",
    },
  },
  {
    id: "datang",
    indo: "Datang",
    ngoko: "Teka",
    krama: "Dugi",
    kramaInggil: "Rawuh",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765094482/Gemini_Generated_Image_ajvd68ajvd68ajvd_resized_tb0nbv.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189698/datang_dfqao3.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189691/teka_mos8yz.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189621/dugi_vabn29.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189669/rawuh_xrl0uc.mp4",
    },
  },
  {
    id: "pulang",
    indo: "Pulang",
    ngoko: "Mulih",
    krama: "Wangsul",
    kramaInggil: "Kondur",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765039317/Gemini_Generated_Image_k7yd3sk7yd3sk7yd_jdghdh.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189717/pulang_sqwzji.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189686/mulih_ynspug.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189646/wangsul_qmvd3r.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189661/kondur_y27mbq.mp4",
    },
  },
  {
    id: "pergi",
    indo: "Pergi",
    ngoko: "Lunga",
    krama: "Kesah",
    kramaInggil: "Tindak",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765094399/Gemini_Generated_Image_dx6147dx6147dx61_resized_nmvsrn.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189716/pergi_gepvut.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189684/lunga_pvnmiz.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189623/kesah_wnxwib.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189673/tindak_bfdajo.mp4",
    },
  },
  {
    id: "mendengar",
    indo: "Mendengar",
    ngoko: "Krungu",
    krama: "Mireng",
    kramaInggil: "Midhangetaken",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765093257/Gemini_Generated_Image_55q39q55q39q55q3_ovg7oo.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189707/mendengar_bzcysr.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189682/krungu_yfuacc.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189627/mireng_cfaqz8.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189662/midhangetaken_ix0jyf.mp4",
    },
  },
  {
    id: "kamu",
    indo: "Kamu",
    ngoko: "Kowe",
    krama: "Sampeyan",
    kramaInggil: "Panjenengan",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765087271/Gemini_Generated_Image_z380c7z380c7z380_tkyfth.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189747/kamu_s19upy.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189682/kowe_nykvae.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189641/sampeyan_qncnfm.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189666/panjenengan_ql66t9.mp4",
    },
  },
  {
    id: "mengambil",
    indo: "Mengambil",
    ngoko: "Njupuk",
    krama: "Mendhet",
    kramaInggil: "Mundhut",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765087360/Gemini_Generated_Image_wiwkevwiwkevwiwk_cckjup.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189713/mengambil_rixd7z.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189688/njupuk_ity8l9.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189626/mendhet_lz0xug.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189662/mundhur_xihbrr.mp4",
    },
  },
  {
    id: "melihat",
    indo: "Melihat",
    ngoko: "Ndelok",
    krama: "Ningali",
    kramaInggil: "Mirsani",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765087442/Gemini_Generated_Image_nf5ffrnf5ffrnf5f_oikmrh.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189705/melihat_gwosmu.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189686/ndelok_totyiu.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189631/ningali_wsztpb.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189662/mirsani_zymb7y.mp4",
    },
  },
  {
    id: "hati",
    indo: "Hati",
    ngoko: "Ati",
    krama: "Manah",
    kramaInggil: "Penggalih",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765087515/Gemini_Generated_Image_cqbtrfcqbtrfcqbt_mcdw80.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189702/hati_vveety.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189675/ati_qrainx.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189624/manah_fhx00l.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189667/penggalih_qqleuj.mp4",
    },
  },
  {
    id: "bangun",
    indo: "Bangun",
    ngoko: "Tangi",
    krama: "Tangi",
    kramaInggil: "Wungu",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765087584/Gemini_Generated_Image_2us3122us3122us3_v3ousv.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189694/bangun_qdxyvm.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189690/tangi_vyunwk.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189643/tangi_m9wbvv.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189674/wungu_v7qjno.mp4",
    },
  },
  {
    id: "mandi",
    indo: "Mandi",
    ngoko: "Adus",
    krama: "Adus",
    kramaInggil: "Siram",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765600266/Gemini_Generated_Image_6sg4h56sg4h56sg4_rjitpt.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189706/mandi_ljz19m.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189675/adus_cohmp5.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189621/adus_jf3f9f.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189671/siram_qjxvcl.mp4",
    },
  },
  {
    id: "panjang",
    indo: "Panjang",
    ngoko: "Dawa",
    krama: "Panjang",
    kramaInggil: "Panjang",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765087695/Gemini_Generated_Image_knckhoknckhoknck_wukurs.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189716/panjang_ju5e0q.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189678/dawa_ootsma.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189632/panjang_obnchj.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189665/panjang_yqcqjk.mp4",
    },
  },
  {
    id: "badan",
    indo: "Badan",
    ngoko: "Awak",
    krama: "Badan",
    kramaInggil: "Salira",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765287042/Gemini_Generated_Image_ynei7jynei7jynei_q2oloi.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189694/badan_mkgy6j.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189676/awak_trznfy.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189620/badan_oqk11v.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189670/salira_sfjcqh.mp4",
    },
  },
  {
    id: "air",
    indo: "Air",
    ngoko: "Banyu",
    krama: "Toya",
    kramaInggil: "Toya",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765087827/Gemini_Generated_Image_ejzf80ejzf80ejzf_w36vio.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189693/air_qp5sx3.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189676/banyu_aafye8.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189644/toya_iw9baz.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189673/toya_m5qsuh.mp4",
    },
  },
  {
    id: "tanah",
    indo: "Tanah",
    ngoko: "Lemah",
    krama: "Siti",
    kramaInggil: "Siti",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765087886/Gemini_Generated_Image_64am0f64am0f64am_sboyu5.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189719/tanah_zqcwkb.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189683/lemah_mlbam4.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189642/siti_hzawyd.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189672/siti_ixtbsi.mp4",
    },
  },
  {
    id: "padi",
    indo: "Padi",
    ngoko: "Pari",
    krama: "Pantun",
    kramaInggil: "Pantun",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765087937/Gemini_Generated_Image_h97frdh97frdh97f_wqgghw.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189714/padi_ieefaj.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189689/pari_uxoxjq.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189633/pantun_f3m8g6.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189666/pantun_djfghj.mp4",
    },
  },
  {
    id: "bata",
    indo: "Bata",
    ngoko: "Bata",
    krama: "Banon",
    kramaInggil: "Banon",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765088654/Gemini_Generated_Image_hh57a9hh57a9hh57_resized_vyvohd.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189695/bata_yqdvkl.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189677/bata_jgpxyk.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189621/banon_qyb5nl.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189655/banon_e8jvkz.mp4",
    },
  },
  {
    id: "berani",
    indo: "Berani",
    ngoko: "Wani",
    krama: "Wantun",
    kramaInggil: "Wantun",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/v1765600391/Gemini_Generated_Image_yspy9eyspy9eyspy_sbtavv.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189695/berani_sevsw4.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189693/wani_syvl4z.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189650/wantun_l8orzc.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189674/wantun_ig6hba.mp4",
    },
  },
  {
    id: "gula",
    indo: "Gula",
    ngoko: "Gula",
    krama: "Gendhis",
    kramaInggil: "Gendhis",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765088699/Gemini_Generated_Image_uqqzznuqqzznuqqz_resized.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189702/gula_yjet1t.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189681/gula_m02q4u.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189623/gendhis_krzbcn.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189659/gendhis_ggfgos.mp4",
    },
  },
  {
    id: "anak",
    indo: "Anak",
    ngoko: "Anak",
    krama: "Yoga",
    kramaInggil: "Putra",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765088843/Gemini_Generated_Image_6r0qsj6r0qsj6r0q_resized.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189693/anak_hyaesv.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189675/anak_kivqio.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189651/yoga_wi1r7w.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189668/putra_tmkakw.mp4",
    },
  },
  {
    id: "bicara",
    indo: "Bicara",
    ngoko: "Ngomong",
    krama: "Matur",
    kramaInggil: "Ngendika",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765091484/Gemini_Generated_Image_86bbr086bbr086bb_resized.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189696/bicara_woc7fz.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189687/ngomong_jbtchn.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189624/matur_ovqfzf.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189663/ngendika_yjl0hp.mp4",
    },
  },
  {
    id: "laki-laki",
    indo: "Laki-laki",
    ngoko: "Lanang",
    krama: "Jaler",
    kramaInggil: "Kakung",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765091724/Gemini_Generated_Image_fpaxnufpaxnufpax_resized_mkuwho.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189707/laki-laki_xexut8.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189683/lanang_uk8fcl.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189623/jaler_gfu73k.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189660/kakung_dl08po.mp4",
    },
  },
  {
    id: "ikut",
    indo: "Ikut",
    ngoko: "Melu",
    krama: "Tumut",
    kramaInggil: "Dherek",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765091797/Gemini_Generated_Image_skxhymskxhymskxh_beg8wd.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189702/ikut_zmmpvg.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189685/melu_smpiit.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189645/tumut_e1dfe4.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189657/dherek_lmca5b.mp4",
    },
  },
  {
    id: "jalan",
    indo: "Jalan",
    ngoko: "Dalan",
    krama: "Radosan",
    kramaInggil: "Margi",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765091920/Gemini_Generated_Image_xqkw1exqkw1exqkw_xiacv4.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189746/jalan_vwge1q.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189678/dalan_kigw0u.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189636/radosan_srkrhn.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189661/margi_p5u7d3.mp4",
    },
  },
  {
    id: "minum",
    indo: "Minum",
    ngoko: "Ngombe",
    krama: "Nginum",
    kramaInggil: "Ngunjuk",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765091976/Gemini_Generated_Image_kz8ry0kz8ry0kz8r_eq9thh.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189713/minum_wkxttj.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189687/ngombe_in1dla.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189630/nginum_jflpyc.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189664/ngunjuk_uiygwh.mp4",
    },
  },
  {
    id: "membeli",
    indo: "Membeli",
    ngoko: "Tuku",
    krama: "Tumbas",
    kramaInggil: "Pundhut",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765092243/Gemini_Generated_Image_1j8aug1j8aug1j8a_oaqkbc.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189707/membeli_weldq8.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189691/tuku_apcfiw.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189645/tumbas_x1vw5t.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189668/pundur_nkamxp.mp4",
    },
  },
  {
    id: "menyuruh",
    indo: "Menyuruh",
    ngoko: "Ngongkon",
    krama: "Ngengken",
    kramaInggil: "Ngutus",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/v1765600464/Gemini_Generated_Image_nuseznnuseznnuse_myny16.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189713/menyuruh_xteafw.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189688/ngongkon_kaw4dl.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189628/ngengken_hciq8z.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189664/ngutus_i8ha5i.mp4",
    },
  },
  {
    id: "rumah",
    indo: "Rumah",
    ngoko: "Omah",
    krama: "Griya",
    kramaInggil: "Dalem",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765092700/Gemini_Generated_Image_vudf7ovudf7ovudf_wo9jbi.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189718/rumah_b6o0xx.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189689/omah_dt7d7c.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189622/griya_cbwnxr.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189656/dalem_aickas.mp4",
    },
  },
  {
    id: "membawa",
    indo: "Membawa",
    ngoko: "Nggawa",
    krama: "Mbekta",
    kramaInggil: "Ngasta",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765092791/Gemini_Generated_Image_2fwmdm2fwmdm2fwm_dtk5mo.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189707/membawa_mxyw0f.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189687/nggawa_sxuywe.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189626/mbekto_ajchqx.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189663/ngasta_alqdwn.mp4",
    },
  },
  {
    id: "baju",
    indo: "Baju",
    ngoko: "Klambi",
    krama: "Rasukan",
    kramaInggil: "Ageman",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765092917/Gemini_Generated_Image_vq0k8rvq0k8rvq0k_x6t8fn.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189694/baju_ctpmlx.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189682/klambi_qa6yjf.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189637/rasukan_rqwhut.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189651/ageman_xow7h4.mp4",
    },
  },
  {
    id: "uang",
    indo: "Uang",
    ngoko: "Dhuwit",
    krama: "Yatra",
    kramaInggil: "Arta",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765092874/Gemini_Generated_Image_ibe1m8ibe1m8ibe1_wjrf91.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189720/uang_p4bjo2.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189679/dhuwit_vmzubj.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189651/yatra_g0d0kk.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189652/arta_umvtsv.mp4",
    },
  },
  {
    id: "bersedia",
    indo: "Bersedia/Mau",
    ngoko: "Gelem",
    krama: "Purun",
    kramaInggil: "Kersa",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765093112/Gemini_Generated_Image_8nep6z8nep6z8nep_qf8h3d.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189696/bersedia_dqcb84.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189680/gelem_gt6w47.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189636/purun_i1yobi.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189661/kersa_lbl0kl.mp4",
    },
  },
  {
    id: "mata",
    indo: "Mata",
    ngoko: "Mata",
    krama: "Mripat",
    kramaInggil: "Soca",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765093217/Gemini_Generated_Image_cpyhj8cpyhj8cpyh_zcdpc0.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189706/mata_j2ttbo.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189685/mata_jwwtxp.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189627/mripat_hib4tt.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189672/soca_yc6oul.mp4",
    },
  },
  {
    id: "hidung",
    indo: "Hidung",
    ngoko: "Irung",
    krama: "Irung",
    kramaInggil: "Grana",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765093308/Gemini_Generated_Image_ko8wjnko8wjnko8w_enpzic.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189701/hidung_ecvulf.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189681/irung_pe4cmt.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189623/irung_zcwi5b.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189659/grana_c6yij7.mp4",
    },
  },
  {
    id: "telinga",
    indo: "Telinga",
    ngoko: "Kuping",
    krama: "Kuping",
    kramaInggil: "Talingan",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765093357/Gemini_Generated_Image_clsom7clsom7clso_vescza.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189719/telinga_xgrftg.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189683/kuping_mktgsq.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189623/kuping_tmyhjc.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189672/talingan_eobxrj.mp4",
    },
  },
  {
    id: "kepala",
    indo: "Kepala",
    ngoko: "Endhas",
    krama: "Sirah",
    kramaInggil: "Mustaka",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765093446/Gemini_Generated_Image_t7d5vbt7d5vbt7d5_mj8k6p.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189705/kepala_hyavyo.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189679/endas_go6kos.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189641/sirah_axianv.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189663/mustaka_kftq3u.mp4",
    },
  },
  {
    id: "rambut",
    indo: "Rambut",
    ngoko: "Rambut",
    krama: "Rambut",
    kramaInggil: "Rikma",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765093487/Gemini_Generated_Image_fj3i50fj3i50fj3i_nbpx66.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189718/rambut_z6z93o.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189689/rambut_d94vc3.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189637/rambut_bogerq.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189669/rikma_e3gp5y.mp4",
    },
  },
  {
    id: "leher",
    indo: "Leher",
    ngoko: "Gulu",
    krama: "Gulu",
    kramaInggil: "Jangga",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765093732/Gemini_Generated_Image_5kjwwj5kjwwj5kjw_pofj24.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189706/leher_zeeqj4.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189681/gulu_gq1rqk.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189622/gulu_zcvg2k.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189660/jangga_yyzywc.mp4",
    },
  },
  {
    id: "tangan",
    indo: "Tangan",
    ngoko: "Tangan",
    krama: "Tangan",
    kramaInggil: "Asta",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765287506/Gemini_Generated_Image_tjdbputjdbputjdb_xlunfc.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189719/tangan_w2xskw.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189690/tangan_x6jvjo.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189643/tangan_xoe8xo.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189654/asta_r87zdq.mp4",
    },
  },
  {
    id: "kaki",
    indo: "Kaki",
    ngoko: "Sikil",
    krama: "Suku",
    kramaInggil: "Sampeyan",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765093759/Gemini_Generated_Image_usw0ahusw0ahusw0_ev4e53.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189747/kaki_rou9iu.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189690/sikil_kj2rtf.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189643/suku_y9vcq8.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189670/sampeyan_fbqaxx.mp4",
    },
  },
  {
    id: "jari",
    indo: "Jari",
    ngoko: "Driji",
    krama: "Driji",
    kramaInggil: "Racikan",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765600626/Gemini_Generated_Image_70uw6570uw6570uw_hwnywy.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189746/jari_aqeksa.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189679/driji_jmnahx.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189622/driji_vtchqn.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189669/racikan_tlf12m.mp4",
    },
  },
  {
    id: "mulut",
    indo: "Mulut",
    ngoko: "Cangkem",
    krama: "Tutuk",
    kramaInggil: "Tutuk",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765093911/Gemini_Generated_Image_tlfmbwtlfmbwtlfm_resized_ekyi3q.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189714/mulut_otteh9.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189678/cangkem_ul8q7j.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189645/tutuk_hpkd5s.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189673/tutuk_dhcwng.mp4",
    },
  },
  {
    id: "garam",
    indo: "Garam",
    ngoko: "Uyah",
    krama: "Sarem",
    kramaInggil: "Sarem",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765094000/Gemini_Generated_Image_avub6aavub6aavub_resized_sxtopk.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189702/garam_qwf5cv.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189692/uyah_ffycks.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189641/sarem_e9wlda.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189671/sarem_eqpxte.mp4",
    },
  },
  {
    id: "beras",
    indo: "Beras",
    ngoko: "Beras",
    krama: "Uwos",
    kramaInggil: "Uwos",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765094025/Gemini_Generated_Image_pbw4a2pbw4a2pbw4_xecdtm.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189695/beras_pgud12.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189677/beras_pg4n9e.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189645/uwos_bhiaud.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189674/uwos_ime8a4.mp4",
    },
  },
  // {
  //   id: "dahi",
  //   indo: "Dahi",
  //   ngoko: "Bathuk",
  //   krama: "Bathuk",
  //   kramaInggil: "Palarapan",
  //   imageUrl:
  //     "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765094066/Gemini_Generated_Image_8h1fxk8h1fxk8h1f_finndm.png",
  //   audio: {
  //     indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189697/dahi_kfalkk.mp4",
  //     ngoko:
  //       "https://res.cloudinary.com/drag95ahy/video/upload/v1765189677/bathuk_cnmidy.mp4",
  //     krama:
  //       "https://res.cloudinary.com/drag95ahy/video/upload/v1765189621/bathuk_a3ziim.mp4",
  //     kramaInggil:
  //       "https://res.cloudinary.com/drag95ahy/video/upload/v1765189665/palaparan_y9ormk.mp4",
  //   },
  // },
  {
    id: "perempuan",
    indo: "Perempuan",
    ngoko: "Wadon",
    krama: "Estri",
    kramaInggil: "Putri",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765094241/Gemini_Generated_Image_eal4uqeal4uqeal4_resized_e1x5ta.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189716/perempuan_geyfuv.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189692/wadon_ifpuuz.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189623/estri_blsjv9.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189668/putro_qq7cal.mp4",
    },
  },
  {
    id: "duduk",
    indo: "Duduk",
    ngoko: "Lungguh",
    krama: "Lenggah",
    kramaInggil: "Pinarak",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765094288/Gemini_Generated_Image_xu5knsxu5knsxu5k_resized_b8gzo9.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189698/duduk_pqr9su.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189684/lungguh_mx2wps.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189624/lengga_nk2m4r.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189667/pinarak_cgpjwe.mp4",
    },
  },
  {
    id: "pisang",
    indo: "Pisang",
    ngoko: "Gedhang",
    krama: "Pisang",
    kramaInggil: "Pisang",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765094331/Gemini_Generated_Image_d629nyd629nyd629_resized_glozry.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189717/pisang_u6f6da.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189680/gedhang_xnhfah.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189636/pisang_ijyxxq.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189667/pisang_qe6th3.mp4",
    },
  },
  {
    id: "meminta",
    indo: "Meminta",
    ngoko: "Njaluk",
    krama: "Nyuwun",
    kramaInggil: "Nyuwun",
    imageUrl:
      "https://res.cloudinary.com/drag95ahy/image/upload/w_640,f_webp,q_auto:low/v1765094634/Gemini_Generated_Image_2mpuoz2mpuoz2mpu_mhsxlq.png",
    audio: {
      indo: "https://res.cloudinary.com/drag95ahy/video/upload/v1765189707/meminta_w0al9j.mp4",
      ngoko:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189688/njaluk_s6d2uj.mp4",
      krama:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189631/nyuwun_tjttfn.mp4",
      kramaInggil:
        "https://res.cloudinary.com/drag95ahy/video/upload/v1765189664/nyuwun_wimsvc.mp4",
    },
  },
];
