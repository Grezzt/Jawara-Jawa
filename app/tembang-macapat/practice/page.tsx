// @/app/tembang-macapat/practice/page.tsx
"use client";
import SingingPractice from "@/components/SingingPractice";
import gambuhData from "@/data/tembang/gambuh_1_hml5og.json";
import NavbarLanding from "@/components/NavbarLanding";
import Footer from "@/components/Footer";
import BackButton from "@/components/njawi-look/BackButton";
import BackgroundPattern from "@/components/njawi-look/BackgroundPattern";

export default function PracticePage() {
  // Using the first gambuh song as an example
  const audioSrc = "https://res.cloudinary.com/drag95ahy/video/upload/v1765612060/gambuh_1_hml5og.mp3";

  return (
    <main className="min-h-screen bg-[#FFF5E4] text-[#2D1E12] font-sans selection:bg-[#FF7F3F] selection:text-white">
      <NavbarLanding />
      <BackgroundPattern />

      <div className="container mx-auto px-4 py-32 relative z-10">
        <div className="mb-8">
          <BackButton />
        </div>

        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-bold font-philosopher mb-4">
            Latihan <span className="text-[#FF7F3F]">Nembang</span>
          </h1>
          <p className="text-lg text-[#2D1E12]/80 max-w-2xl mx-auto">
            Cobalah bernyanyi mengikuti nada tembang berikut.
          </p>
        </div>

        <div className="flex justify-center">
          <SingingPractice
            audioSrc={audioSrc}
            pitchData={gambuhData}
            title="Tembang Gambuh - Baris 1"
          />
        </div>
      </div>
      <Footer />
    </main>
  );
}
