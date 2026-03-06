// @/app/tembang-macapat/page.tsx
import NavbarLanding from "@/components/NavbarLanding";
import Footer from "@/components/Footer";
import BackgroundPattern from "@/components/njawi-look/BackgroundPattern";
import { musicPlaylist } from "@/data/music";
import TembangList from "@/components/tembang/TembangList";
import gambuh1 from "@/data/tembang/gambuh_1_hml5og.json";
import gambuh2 from "@/data/tembang/gambuh_2_xieyau.json";
import gambuh3 from "@/data/tembang/gambuh_3_dx8kad.json";
import gambuh4 from "@/data/tembang/gambuh_4_dsojmk.json";
import gambuh5 from "@/data/tembang/gambuh_5_smgh85.json";
import pocung1 from "@/data/tembang-pocung/pocung_1_gcyyxf.json";
import pocung2 from "@/data/tembang-pocung/pocung_2_flkhgn.json";
import pocung3 from "@/data/tembang-pocung/pocung_3_ayvw2p.json";
import pocung4 from "@/data/tembang-pocung/pocung_4_jmxdvz.json";

const pitchDataMap: Record<string, any> = {
  "1-1": gambuh1,
  "1-2": gambuh2,
  "1-3": gambuh3,
  "1-4": gambuh4,
  "1-5": gambuh5,
  "2-1": pocung1,
  "2-2": pocung2,
  "2-3": pocung3,
  "2-4": pocung4,
};

const TembangMacapatPage = () => {
  return (
    <main className="min-h-screen bg-[#FFF5E4] text-[#2D1E12] font-sans selection:bg-[#FF7F3F] selection:text-white">
      <NavbarLanding />
      <BackgroundPattern />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-28 md:py-32 relative z-10">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-philosopher mb-3 sm:mb-4">
            Tembang <span className="text-[#FF7F3F]">Macapat</span>
          </h1>
          <p className="text-base sm:text-lg text-[#2D1E12]/80 max-w-2xl mx-auto px-4">
            Kumpulan tembang tradisional Jawa yang sarat makna dan filosofi
            kehidupan.
          </p>
        </div>

        {/* Playlist */}
        <TembangList playlist={musicPlaylist} pitchDataMap={pitchDataMap} />
      </div>

      <Footer />
    </main>
  );
};

export default TembangMacapatPage;
