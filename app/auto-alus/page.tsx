// @/app/auto-alus/page.tsx
import NavbarLanding from "@/components/NavbarLanding";
import Footer from "@/components/Footer";
import JavaneseConverter from "@/components/JavaneseConverter";
import { Sparkles, Zap, Heart, MessageCircle } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Auto Alus - Konverter Bahasa Jawa Ngoko ke Krama",
  description: "Ubah bahasa Jawa Ngoko menjadi Krama dengan mudah menggunakan AI. Konverter bahasa Jawa otomatis dan akurat.",
};

const AutoAlusPage = () => {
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
            <Sparkles size={16} className="text-[#2D1E12]" />
            <span className="text-[#2D1E12] font-bold text-sm">
              AI-Powered Converter
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-philosopher text-[#2D1E12] mb-6">
            Auto <span className="text-[#FF7F3F] underline decoration-wavy decoration-4 underline-offset-8">Alus</span>
          </h1>
          <p className="text-xl md:text-2xl text-[#2D1E12]/80 max-w-2xl mx-auto font-medium leading-relaxed">
            Gak perlu takut kualat pas ngomong sama wong tuo. <br />
            Ketik Ngoko, langsung dadi Krama Alus!
          </p>
        </div>

        {/* Converter Section (Client Component) */}
        <JavaneseConverter />

        {/* Info Section */}
        <div className="max-w-6xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-[2rem] p-8 border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] hover:-translate-y-2 transition-transform">
            <div className="w-14 h-14 bg-[#FFC857] rounded-2xl border-2 border-[#2D1E12] flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_#2D1E12]">
              <Zap className="text-[#2D1E12]" size={28} />
            </div>
            <h3 className="font-bold text-2xl text-[#2D1E12] mb-3 font-philosopher">Sat Set Wat Wet</h3>
            <p className="text-[#2D1E12]/70 font-medium">
              Gak pake lama! Ketik curhatanmu pake bahasa ngoko, langsung disulap jadi krama inggil sek sekejap mata.
            </p>
          </div>

          <div className="bg-[#FF7F3F] rounded-[2rem] p-8 border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] hover:-translate-y-2 transition-transform text-white">
            <div className="w-14 h-14 bg-[#2D1E12] rounded-2xl border-2 border-white flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_white]">
              <Heart className="text-[#FF7F3F]" size={28} />
            </div>
            <h3 className="font-bold text-2xl text-white mb-3 font-philosopher">Anti Kualat</h3>
            <p className="text-white/90 font-medium">
              Cocok buat kamu Gen Z yang mau PDKT sama calon mertua tapi takut salah ngomong. Auto direstui!
            </p>
          </div>

          <div className="bg-white rounded-[2rem] p-8 border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] hover:-translate-y-2 transition-transform">
            <div className="w-14 h-14 bg-[#FFC857] rounded-2xl border-2 border-[#2D1E12] flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_#2D1E12]">
              <MessageCircle className="text-[#2D1E12]" size={28} />
            </div>
            <h3 className="font-bold text-2xl text-[#2D1E12] mb-3 font-philosopher">Natural Pol</h3>
            <p className="text-[#2D1E12]/70 font-medium">
              Hasil terjemahannya gak kaku kayak robot. Luwes, sopan, dan pastinya sesuai unggah-ungguh boso.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}

export default AutoAlusPage;
