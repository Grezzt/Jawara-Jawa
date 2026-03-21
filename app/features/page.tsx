// @/app/features/page.tsx
import NavbarLanding from "@/components/NavbarLanding";
import Footer from "@/components/Footer";
import type { Metadata } from "next";
import { Camera, PenTool, Brain, MessageSquare, Zap, SquareActivityIcon } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Fitur - JawaraJawa",
  description: "Jelajahi semua fitur JawaraJawa untuk belajar bahasa dan budaya Jawa dengan cara yang seru dan interaktif.",
};

const features = [
  {
    icon: Camera,
    title: "Njawi Look",
    description: "Virtual photoshoot dengan busana adat Jawa menggunakan AI. Spill fotomu dan biarkan AI yang sulap jadi look Jawa paling otentik!",
    gradient: "from-[#FF7F3F] to-[#FFC857]",
    href: "/njawi-look",
    badge: "AI Photo Booth"
  },
  {
    icon: PenTool,
    title: "Aksara Lab",
    description: "Belajar nulis aksara Jawa dengan sistem deteksi AI yang canggih. Latihan langsung sambil dapet feedback real-time!",
    gradient: "from-[#FFC857] to-[#FF7F3F]",
    href: "/aksara-lab",
    badge: "AI Detection"
  },
  {
    icon: Brain,
    title: "Pepak Battle",
    description: "Kuis interaktif untuk nguji seberapa jago kamu dalam kosakata bahasa Jawa. Challenge yourself dan raih high score!",
    gradient: "from-[#FF7F3F] to-[#FFC857]",
    href: "/javanese-vocabulary-quiz",
    badge: "Interactive Quiz"
  },
  {
    icon: MessageSquare,
    title: "Auto Alus",
    description: "Converter otomatis dari Ngoko ke Krama Inggil pakai AI. Biar bahasamu makin sopan dan pas buat acara formal!",
    gradient: "from-[#FFC857] to-[#FF7F3F]",
    href: "/auto-alus",
    badge: "AI Converter"
  },
  {
    icon: Zap,
    title: "Flash Jowo",
    description: "Flashcard digital untuk belajar vocab bahasa Jawa dengan cepet. Sistem spaced repetition bikin kamu ngapalin lebih efektif!",
    gradient: "from-[#FF7F3F] to-[#FFC857]",
    href: "/flash-jowo",
    badge: "Smart Learning"
  },
  {
    icon: SquareActivityIcon,
    title: "Tanding Jowo",
    description: "Rasakan keseruan PVP untuk menjadi jawara jawa",
    gradient: "from-[#FF7F3F] to-[#FFC857]",
    href: "/tanding-jowo",
    badge: "PVP"
  }
];

const FeaturesPage = () => {
  return (
    <main className="min-h-screen bg-[#FFF5E4] text-[#2D1E12] font-sans selection:bg-[#FF7F3F] selection:text-white">
      <NavbarLanding />

      {/* Background Pattern */}
      <div
        className="fixed inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#2D1E12 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />

      <div className="container mx-auto px-4 py-32 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-x-2 px-4 py-2 bg-[#FFC857] border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] rounded-full mb-6 transform hover:-translate-y-1 transition-transform">
            <Zap size={16} className="text-[#2D1E12]" />
            <span className="text-[#2D1E12] font-bold text-sm">
              Fitur Lengkap
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-philosopher text-[#2D1E12] mb-6">
            Semua <span className="text-[#FF7F3F] underline decoration-wavy decoration-4 underline-offset-8">Fitur</span> JawaraJawa
          </h1>
          <p className="text-xl md:text-2xl text-[#2D1E12]/80 max-w-2xl mx-auto font-medium leading-relaxed">
            Platform all-in-one buat kamu yang pengen belajar budaya Jawa dengan cara yang seru, modern, dan anti-boring!
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Link
                key={index}
                href={feature.href}
                className="group relative bg-white border-2 border-[#2D1E12] rounded-2xl p-8 shadow-[8px_8px_0px_0px_#2D1E12] hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-[4px_4px_0px_0px_#2D1E12] transition-all duration-300"
              >
                {/* Badge */}
                <div className="inline-flex items-center gap-1 px-3 py-1 bg-[#FFF5E4] border border-[#2D1E12] rounded-full mb-4 text-xs font-bold">
                  {feature.badge}
                </div>

                {/* Icon */}
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.gradient} border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon size={32} className="text-white" />
                </div>

                {/* Content */}
                <h3 className="text-2xl md:text-3xl font-bold font-philosopher text-[#2D1E12] mb-3">
                  {feature.title}
                </h3>
                <p className="text-[#2D1E12]/70 text-base leading-relaxed">
                  {feature.description}
                </p>

                {/* Arrow Indicator */}
                <div className="mt-4 flex items-center gap-2 text-[#FF7F3F] font-bold group-hover:gap-4 transition-all">
                  <span>Coba Sekarang</span>
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-[#FF7F3F] to-[#FFC857] border-2 border-[#2D1E12] rounded-2xl p-8 md:p-12 shadow-[8px_8px_0px_0px_#2D1E12] text-center">
          <h2 className="text-3xl md:text-5xl font-bold font-philosopher text-white mb-4">
            Siap Mulai Petualanganmu?
          </h2>
          <p className="text-white/90 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Pilih fitur yang kamu suka dan mulai eksplorasi budaya Jawa dengan cara yang beda!
          </p>
          <Link
            href="/"
            className="inline-block bg-white text-[#2D1E12] px-8 py-4 rounded-full font-bold text-lg border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#2D1E12] transition-all"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}

export default FeaturesPage;
