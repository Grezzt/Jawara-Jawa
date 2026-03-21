// @/app/flash-jowo/page.tsx
import { KOSAKATA } from "@/data/kosaKataJawa";
import FlashcardController from "@/components/FlashcardController";
import NavbarLanding from "@/components/NavbarLanding";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Flashcard Random - JawaraJawa",
  description: "Latihan kosakata bahasa Jawa dengan flashcard interaktif.",
};

const FlashcardRandomPage = () => {
  return (
    <main className="min-h-screen bg-[#FFF5E4] text-[#2D1E12] font-sans selection:bg-[#FF7F3F] selection:text-white">
      <NavbarLanding />

      <div className="pt-32 pb-12 px-4 flex flex-col items-center justify-center min-h-screen">
        {/* <div className="w-full max-w-5xl mb-8 px-4">
          <Link href="/" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#2D1E12] transition-all font-bold text-[#2D1E12]">
            <ArrowLeft size={20} />
            Kembali
          </Link>
        </div> */}

        <div className="text-center mb-12 space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold font-philosopher">
            Flash<span className="text-[#FF7F3F]">Jowo</span>
          </h1>
          <p className="text-xl opacity-80 max-w-2xl mx-auto">
            Tes kemampuan kosakata Jawamu. Klik kartu untuk melihat jawaban.
          </p>
        </div>

        <FlashcardController data={KOSAKATA} />
      </div>
    </main>
  );
}

export default FlashcardRandomPage;
