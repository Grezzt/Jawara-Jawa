// @/data/music.ts

export interface LyricLine {
  id: number;
  imageLine?: string;
  audioLine: string;
  altText: string;
  notation?: string; // Notasi angka
  lyrics?: string;   // Lirik
}

export interface MusicItem {
  id: number;
  title: string;
  lyrics?: LyricLine[];
  src?: string;
  image?: string;
}

export const musicPlaylist: MusicItem[] = [
  {
    id: 1,
    title: "Tembang Gambuh",
    lyrics: [
      {
        id: 1,
        audioLine: "https://res.cloudinary.com/drag95ahy/video/upload/v1765612060/gambuh_1_hml5og.mp3",
        altText: "Sekar gambuh ping catur",
        notation: "7 2 2 2 3 3 3",
        lyrics: "Se-kar gam-buh ping ca-tur"
      },
      {
        id: 2,
        audioLine: "https://res.cloudinary.com/drag95ahy/video/upload/v1765612061/gambuh_2_xieyau.mp3",
        altText: "Kang cinatur, polah kang kalantur",
        notation: "3 2 7 6 6 7 2 2 7 23",
        lyrics: "Kang ci-na-tur, po-lah kang ka-lan-tur"
      },
      {
        id: 3,
        audioLine: "https://res.cloudinary.com/drag95ahy/video/upload/v1765612062/gambuh_3_dx8kad.mp3",
        altText: "Tanpa tutur katula tula katali",
        notation: "6 5 3 6 6 6 6 7 5 6 5 3 2",
        lyrics: "Tan-pa tu-tur ka-tu-la tu-t-la ka-ta-li"
      },
      {
        id: 4,
        audioLine: "https://res.cloudinary.com/drag95ahy/video/upload/v1765612063/gambuh_4_dsojmk.mp3",
        altText: "Kadaluarsa katutuh",
        notation: "5 6 6 6 7 5 6 7",
        lyrics: "Ka-da-lu-ar-sa ka-tu-tuh"
      },
      {
        id: 5,
        audioLine: "https://res.cloudinary.com/drag95ahy/video/upload/v1765612059/gambah_5_smgh85.mp3",
        altText: "Kapatuh pan dadi awon",
        notation: "7 2 3 2 7 6 7 5 6",
        lyrics: "Ka-pa-tuh pan da-di a-won"
      }
    ]
  },
  {
    id: 2,
    title: "Tembang Pocung",
    lyrics: [
      {
        id: 1,
        audioLine: "https://res.cloudinary.com/drag95ahy/video/upload/v1765612063/pocung_1_gcyyxf.mp3",
        altText: "Ngelmu iku, kelakone kanthi laku",
        notation: "6 6 5 3 1 1 1 2 6 6 5 3",
        lyrics: "Ngel mu i ku, ke la ko ne kan thi la ku"
      },
      {
        id: 2,
        audioLine: "https://res.cloudinary.com/drag95ahy/video/upload/v1765612064/pocung_2_flkhgn.mp3",
        altText: "Lekase lawan kas",
        notation: "1 2 6 3 2 1",
        lyrics: "Le ka se la wan kas"
      },
      {
        id: 3,
        audioLine: "https://res.cloudinary.com/drag95ahy/video/upload/v1765612065/pocung_3_ayvw2p.mp3",
        altText: "Tegese kas, nyantosani",
        notation: "1 2 1 3 2 1 21 6",
        lyrics: "Te ge se kas, nyan to sa ni"
      },
      {
        id: 4,
        audioLine: "https://res.cloudinary.com/drag95ahy/video/upload/v1765612066/pocung_4_jmxdvz.mp3",
        altText: "Setya budya, pangekese dur hangkara",
        notation: "3 3 5 3 2 2 1 6, 3 56 3 2",
        lyrics: "Se tya bu dya, pa nge ke se dur hang ka ra"
      }
    ]
  },
  {
    id: 3,
    title: "Tembang Megatruh",
    src: "/tembang/megatruh.flac",
    image: "/pupuh/megatruh.png",
  },
  {
    id: 4,
    title: "Tembang Mijil",
    src: "/tembang/mijil.flac",
    image: "/pupuh/mijil.png",
  },
  {
    id: 5,
    title: "Tembang Maskumambang",
    src: "/tembang/maskumambang.flac",
    image: "/pupuh/maskumambang.png",
  },
  {
    id: 6,
    title: "Tembang Sinom",
    src: "/tembang/sinom.flac",
    image: "/pupuh/sinom.png",
  },
];