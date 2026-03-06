// @/app/aksara-lab/page.tsx
import NavbarLanding from "@/components/NavbarLanding";
import Footer from "@/components/Footer";
import PracticeContent from "@/components/PracticeContent";
import { Sparkles, PenTool, History, Share2 } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nulis Aksara - Latihan Menulis Aksara Jawa",
  description: "Belajar menulis aksara Jawa dengan teknologi AI. Lestarikan budaya Jawa dengan cara yang modern dan menyenangkan.",
};

const WritingJavaneseScriptPage = () => {
  return (
    <main className="min-h-screen bg-[#FFF5E4] text-[#2D1E12] font-sans selection:bg-[#FF7F3F] selection:text-white">
      <NavbarLanding />

      {/* Background Pattern */}
      <div className="fixed inset-0 opacity-10 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(#2D1E12 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
      </div>

      <div className="container mx-auto px-4 py-32 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-x-2 px-4 py-2 bg-[#FFC857] border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] rounded-full mb-6 transform hover:-translate-y-1 transition-transform">
            <PenTool size={16} className="text-[#2D1E12]" />
            <span className="text-[#2D1E12] font-bold text-sm">
              AI-Powered Writing
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-philosopher text-[#2D1E12] mb-6">
            Nulis <span className="text-[#FF7F3F] underline decoration-wavy decoration-4 underline-offset-8">Aksara</span>
          </h1>
          <p className="text-xl md:text-2xl text-[#2D1E12]/80 max-w-2xl mx-auto font-medium leading-relaxed">
            Aja ngaku wong Jowo yen ra iso nulis Hanacaraka! <br />
            Yuk, sinau nulis aksara Jawa ben tetep lestari.
          </p>
        </div>

        {/* Practice Content Wrapper */}
        <div className="bg-white rounded-[2.5rem] border-4 border-[#2D1E12] shadow-[12px_12px_0px_0px_#2D1E12] overflow-hidden">
          <PracticeContent />
        </div>

        {/* Info Section */}
        <div className="max-w-6xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-[2rem] p-8 border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] hover:-translate-y-2 transition-transform">
            <div className="w-14 h-14 bg-[#FFC857] rounded-2xl border-2 border-[#2D1E12] flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_#2D1E12]">
              <Sparkles className="text-[#2D1E12]" size={28} />
            </div>
            <h3 className="font-bold text-2xl text-[#2D1E12] mb-3 font-philosopher">AI Koreksi</h3>
            <p className="text-[#2D1E12]/70 font-medium">
              Tulisanmu bakal dikoreksi langsung karo AI. Dadi ngerti endi sing bener, endi sing kurang pas.
            </p>
          </div>

          <div className="bg-[#FF7F3F] rounded-[2rem] p-8 border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] hover:-translate-y-2 transition-transform text-white">
            <div className="w-14 h-14 bg-[#2D1E12] rounded-2xl border-2 border-white flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_white]">
              <History className="text-[#FF7F3F]" size={28} />
            </div>
            <h3 className="font-bold text-2xl text-white mb-3 font-philosopher">Warisan Budaya</h3>
            <p className="text-white/90 font-medium">
              Aksara Jawa iku identitas kita. Kalo bukan kita Gen Z yang ngelestariin, siapa lagi?
            </p>
          </div>

          <div className="bg-white rounded-[2rem] p-8 border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] hover:-translate-y-2 transition-transform">
            <div className="w-14 h-14 bg-[#FFC857] rounded-2xl border-2 border-[#2D1E12] flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_#2D1E12]">
              <Share2 className="text-[#2D1E12]" size={28} />
            </div>
            <h3 className="font-bold text-2xl text-[#2D1E12] mb-3 font-philosopher">Pamer Skill</h3>
            <p className="text-[#2D1E12]/70 font-medium">
              Bisa nulis aksara Jawa itu keren lho! Tunjukin ke temen-temenmu kalau kamu Gen Z yang berbudaya.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}

export default WritingJavaneseScriptPage;
