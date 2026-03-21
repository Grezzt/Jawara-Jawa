// @/app/about/page.tsx
import NavbarLanding from "@/components/NavbarLanding";
import Footer from "@/components/Footer";
import Image from "next/image";
import { ArrowUpRight, Sparkles, Gamepad2, BrainCircuit, Heart } from "lucide-react";

const AboutJawaraJawaPage = () => {
  return (
    <div className="bg-[#FFF5E4] min-h-screen font-sans text-[#2D1E12] selection:bg-[#FF7F3F] selection:text-white">
      <NavbarLanding />

      {/* Hero Section - Gen Z Style: Big, Bold, Minimalist but Loud */}
      <section className="relative pt-40 pb-12 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center space-y-8">

            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter font-philosopher leading-[0.9]">
              Iso<span className="text-[#FF7F3F]">Jowo</span>
            </h1>

            <p className="text-xl md:text-2xl max-w-2xl mx-auto font-medium opacity-80 leading-relaxed">
              Nglestarekake budaya Jawa kanthi cara sing <span className="italic font-serif text-[#FF7F3F]">mbois</span> lan kekinian.
            </p>
          </div>
        </div>

        {/* Marquee Effect */}
        <div className="mt-20 -rotate-2 bg-[#2D1E12] text-[#FFF5E4] py-4 overflow-hidden whitespace-nowrap border-y-4 border-[#FF7F3F]">
          <div className="animate-marquee inline-block">
            <span className="text-2xl font-bold mx-8">★ BELAJAR AKSARA JAWA</span>
            <span className="text-2xl font-bold mx-8">★ GAMIFIKASI SERU</span>
            <span className="text-2xl font-bold mx-8">★ TEKNOLOGI AI</span>
            <span className="text-2xl font-bold mx-8">★ LESTARI BUDAYA</span>
            <span className="text-2xl font-bold mx-8">★ BELAJAR AKSARA JAWA</span>
            <span className="text-2xl font-bold mx-8">★ GAMIFIKASI SERU</span>
            <span className="text-2xl font-bold mx-8">★ TEKNOLOGI AI</span>
            <span className="text-2xl font-bold mx-8">★ LESTARI BUDAYA</span>
          </div>
          <div className="animate-marquee inline-block" aria-hidden="true">
            <span className="text-2xl font-bold mx-8">★ BELAJAR AKSARA JAWA</span>
            <span className="text-2xl font-bold mx-8">★ GAMIFIKASI SERU</span>
            <span className="text-2xl font-bold mx-8">★ TEKNOLOGI AI</span>
            <span className="text-2xl font-bold mx-8">★ LESTARI BUDAYA</span>
            <span className="text-2xl font-bold mx-8">★ BELAJAR AKSARA JAWA</span>
            <span className="text-2xl font-bold mx-8">★ GAMIFIKASI SERU</span>
            <span className="text-2xl font-bold mx-8">★ TEKNOLOGI AI</span>
            <span className="text-2xl font-bold mx-8">★ LESTARI BUDAYA</span>
          </div>
        </div>
      </section>

      {/* Bento Grid Section - Vision & Features */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Main Vision Card */}
            <div className="md:col-span-2 bg-white rounded-[2rem] p-8 md:p-12 border-2 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_#2D1E12] transition-all">
              <h2 className="text-4xl font-bold mb-6 font-philosopher">Misi Kami</h2>
              <p className="text-lg md:text-xl leading-relaxed opacity-90">
                JawaraJawa lahir karena kita gamau Bahasa Jawa cuma jadi kenangan. Kita pengen bikin belajar Bahasa Jawa itu se-asik scroll TikTok, se-addictive main game, dan se-canggih AI masa kini.
              </p>
              <div className="mt-8 flex gap-4">
                <div className="px-6 py-3 bg-[#FFC857] rounded-xl font-bold border border-[#2D1E12] flex items-center gap-2 shadow-[4px_4px_0px_0px_#2D1E12]">
                  Modern <ArrowUpRight className="w-5 h-5" />
                </div>
                <div className="px-6 py-3 bg-[#FF7F3F] text-white rounded-xl font-bold border border-[#2D1E12] flex items-center gap-2 shadow-[4px_4px_0px_0px_#2D1E12]">
                  Fun <Heart className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Feature Card 1: AI */}
            <div className="bg-[#2D1E12] text-[#FFF5E4] rounded-[2rem] p-8 md:p-10 border-2 border-[#2D1E12] shadow-[8px_8px_0px_0px_#FF7F3F] flex flex-col justify-between group hover:-translate-y-1 transition-transform min-h-[280px]">
              <BrainCircuit className="w-12 h-12 text-[#FFC857] group-hover:rotate-12 transition-transform" />
              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-3 font-philosopher">AI Powered</h3>
                <p className="opacity-80 text-base md:text-lg">Scan aksara Jawa pake kamera, langsung tau artinya. Magic? Bukan, ini AI.</p>
              </div>
            </div>

            {/* Feature Card 2: Gamification */}
            <div className="bg-[#FFC857] rounded-[2rem] p-8 md:p-10 border-2 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] flex flex-col justify-between group hover:-translate-y-1 transition-transform min-h-[280px]">
              <Gamepad2 className="w-12 h-12 text-[#2D1E12] group-hover:-rotate-12 transition-transform" />
              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-3 text-[#2D1E12] font-philosopher">Gamified</h3>
                <p className="text-[#2D1E12] opacity-90 text-base md:text-lg">Push rank kok di game doang? Di sini juga bisa push rank aksara Jawa!</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section - Image Based but with Pop Style */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-6xl font-bold font-philosopher">
              The <span className="text-[#FF7F3F] underline decoration-wavy decoration-2 underline-offset-8">Creators</span>
            </h2>
            <p className="text-xl opacity-80">
              Tiga mahasiswa gabut yang peduli budaya.
            </p>
          </div>

          <div className="relative w-full max-w-6xl mx-auto aspect-[16/9] md:aspect-[2/1] rounded-[2.5rem] overflow-hidden border-4 border-[#2D1E12] shadow-[12px_12px_0px_0px_#2D1E12] bg-white group/container">

            <Image
              src="https://res.cloudinary.com/dqhuvu22u/image/upload/f_webp/v1765557480/jawir/Gemini_Generated_Image_au9b7gau9b7gau9b_1_o8x51s.png"
              alt="Tim JawaraJawa"
              fill
              className="object-contain object-bottom z-10 transition-transform duration-700 group-hover/container:scale-105"
            />

            {/* Person 1 - Left (Alie) */}
            <div className="absolute bottom-[20%] left-[2%] md:left-[15%] z-20 group">
              <div className="bg-white px-3 py-2 md:px-6 md:py-3 rounded-xl md:rounded-2xl border-2 border-[#2D1E12] shadow-[2px_2px_0px_0px_#2D1E12] md:shadow-[4px_4px_0px_0px_#2D1E12] group-hover:-translate-y-2 group-hover:shadow-[4px_4px_0px_0px_#2D1E12] md:group-hover:shadow-[6px_6px_0px_0px_#2D1E12] transition-all cursor-pointer">
                <h3 className="font-bold text-xs md:text-lg whitespace-nowrap">Fardila Bintang Adinata</h3>
                <p className="text-[#FF7F3F] text-[10px] md:text-xs font-bold uppercase tracking-wider">AI Developer</p>
              </div>
              {/* Speech Bubble */}
              <div className="absolute -top-8 md:-top-12 left-1/2 -translate-x-1/2 bg-[#2D1E12] text-[#FFF5E4] text-[10px] md:text-xs px-2 py-1 md:px-3 md:py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                "Coding is Art"
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#2D1E12] rotate-45"></div>
              </div>
            </div>

            {/* Person 2 - Center (Restu) */}
            <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2 z-20 group">
              <div className="bg-white px-3 py-2 md:px-6 md:py-3 rounded-xl md:rounded-2xl border-2 border-[#2D1E12] shadow-[2px_2px_0px_0px_#2D1E12] md:shadow-[4px_4px_0px_0px_#2D1E12] group-hover:-translate-y-2 group-hover:shadow-[4px_4px_0px_0px_#2D1E12] md:group-hover:shadow-[6px_6px_0px_0px_#2D1E12] transition-all cursor-pointer">
                <h3 className="font-bold text-xs md:text-lg whitespace-nowrap">Andhika Prasetyo</h3>
                <p className="text-[#FF7F3F] text-[10px] md:text-xs font-bold uppercase tracking-wider">UI UX Designer</p>
              </div>
              {/* Speech Bubble */}
              <div className="absolute -top-8 md:-top-12 left-1/2 -translate-x-1/2 bg-[#2D1E12] text-[#FFF5E4] text-[10px] md:text-xs px-2 py-1 md:px-3 md:py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                "Design is Life"
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#2D1E12] rotate-45"></div>
              </div>
            </div>

            {/* Person 3 - Right (Yogawan) */}
            <div className="absolute bottom-[20%] right-[2%] md:right-[15%] z-20 group">
              <div className="bg-white px-3 py-2 md:px-6 md:py-3 rounded-xl md:rounded-2xl border-2 border-[#2D1E12] shadow-[2px_2px_0px_0px_#2D1E12] md:shadow-[4px_4px_0px_0px_#2D1E12] group-hover:-translate-y-2 group-hover:shadow-[4px_4px_0px_0px_#2D1E12] md:group-hover:shadow-[6px_6px_0px_0px_#2D1E12] transition-all cursor-pointer">
                <h3 className="font-bold text-xs md:text-lg whitespace-nowrap">Satria Ridho Eksobar</h3>
                <p className="text-[#FF7F3F] text-[10px] md:text-xs font-bold uppercase tracking-wider">Front End Engineer</p>
              </div>
              {/* Speech Bubble */}
              <div className="absolute -top-8 md:-top-12 left-1/2 -translate-x-1/2 bg-[#2D1E12] text-[#FFF5E4] text-[10px] md:text-xs px-2 py-1 md:px-3 md:py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                "Pixel Perfect"
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#2D1E12] rotate-45"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutJawaraJawaPage;
