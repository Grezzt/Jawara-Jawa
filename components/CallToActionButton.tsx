// @/components/CallToActionButton.tsx
import Image from "next/image";
import Link from "next/link";
import { LineSquiggle, Library } from "lucide-react";

const CallToActionButton = () => {
  return (
    <section
      className="relative min-h-screen px-4 sm:px-8 md:px-16 lg:px-40 py-16 lg:py-0 flex items-center overflow-hidden"
      style={{
        background:
          "linear-gradient(281deg, #351817 0%, rgba(53, 24, 23, 0.80) 50%, #000 100%)",
      }}
    >
      <div className="flex flex-col gap-y-4 sm:gap-y-6 relative z-30">
        <div className="flex flex-col gap-y-2 sm:gap-y-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl text-white">
            Belajar Aksara Jawa memang
          </h2>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-secondary">
            SESERU ITUUUUU!
          </h2>
        </div>
        <p className="text-base sm:text-lg text-white/60 max-w-md">
          Yuk kita eksplor lebih dalam tentang aksara Jawa, dari sejarahnya
          hingga cara menulisnya. Ayo mulai perjalananmu sekarang!
        </p>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-x-4 z-10">
          <div className="group relative overflow-hidden flex items-center justify-center sm:justify-start gap-x-2 bg-white/10 border border-white/15 px-4 py-2 rounded-full hover:bg-white/20 transition-all cursor-pointer w-full sm:w-auto">
            <LineSquiggle
              size={16}
              className="hidden sm:block absolute -left-6 group-hover:left-4 text-white transition-all duration-300 ease-out shrink-0"
            />
            <Link
              href="/tryon"
              className="group-hover:text-white group-hover:font-bold sm:group-hover:ml-5 text-white/80 font-medium transition-all duration-300 text-sm sm:text-base"
            >
              Mulai belajar aksara
            </Link>
          </div>
          <div className="group relative overflow-hidden flex items-center justify-center sm:justify-start gap-x-2 bg-white/10 border border-white/15 px-4 py-2 rounded-full hover:bg-white/20 transition-all cursor-pointer w-full sm:w-auto">
            <Library
              size={16}
              className="hidden sm:block absolute -left-6 group-hover:left-4 text-white transition-all duration-300 ease-out shrink-0"
            />
            <Link
              href="/tryon"
              className="group-hover:text-white group-hover:font-bold sm:group-hover:ml-5 text-white/80 font-medium transition-all duration-300 text-sm sm:text-base"
            >
              Jelajahi sejarah
            </Link>
          </div>
        </div>
      </div>
      <div className="absolute top-0 right-0 md:-right-10 lg:-right-25 h-full w-full lg:w-3/4 overflow-hidden">
        <Image
          src="/section_cta2.webp"
          alt="Rumah Tradisional Jawa"
          width={600}
          height={0}
          className="relative top-0 right-0 min-h-screen w-auto object-cover md:object-left z-20 opacity-40 sm:opacity-60 md:opacity-100"
          priority={false}
        />
        <div className="hidden md:absolute top-0 -right-4 bottom-0 w-[60%] sm:w-[70%] md:w-[60%] bg-linear-to-l from-[#000000]/80 via-[#000000]/60 to-transparent backdrop-blur-sm z-10 pointer-events-none"></div>
      </div>
    </section>
  );
};

export default CallToActionButton;
