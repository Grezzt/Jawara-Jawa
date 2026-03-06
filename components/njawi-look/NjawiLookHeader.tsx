import { Camera, Shirt, Share2, History } from "lucide-react";

const NjawiLookHeader = () => {
  return (
    <div className="text-center mb-12">
      <div className="inline-flex items-center gap-x-2 px-4 py-2 bg-[#FFC857] border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] rounded-full mb-6 transform hover:-translate-y-1 transition-transform">
        <Camera size={16} className="text-[#2D1E12]" />
        <span className="text-[#2D1E12] font-bold text-sm">
          Filter Anti-Mainstream
        </span>
      </div>
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-philosopher text-[#2D1E12] mb-6">
        Virtual Photoshoot <br/> Pake <span className="text-[#FF7F3F] underline decoration-wavy decoration-4 underline-offset-8">Baju Adat Jawa</span>
      </h1>
      <p className="text-xl md:text-2xl text-[#2D1E12]/80 max-w-2xl mx-auto font-medium leading-relaxed mb-10">
        Spill fotomu, biar AI kami yang sulap jadi look Jawa paling otentik.
      </p>

      <div className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto">
        <div className="bg-white p-4 rounded-xl border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] flex items-center gap-3 text-left hover:-translate-y-1 transition-transform">
            <div className="bg-[#FF7F3F]/20 p-2.5 rounded-lg shrink-0">
                <Shirt size={24} className="text-[#FF7F3F]" />
            </div>
            <div>
                <p className="font-bold text-[#2D1E12]">Otomatis Kece</p>
                <p className="text-sm text-[#2D1E12]/80 font-medium">Lanang pake Beskap, Wedok pake Kebaya</p>
            </div>
        </div>
        
        <div className="bg-white p-4 rounded-xl border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] flex items-center gap-3 text-left hover:-translate-y-1 transition-transform">
            <div className="bg-[#FFC857]/20 p-2.5 rounded-lg shrink-0">
                <Share2 size={24} className="text-[#FFC857]" />
            </div>
            <div>
                <p className="font-bold text-[#2D1E12]">Siap Pamer</p>
                <p className="text-sm text-[#2D1E12]/80 font-medium">Hasil foto bisa langsung di-share</p>
            </div>
        </div>

        <div className="bg-white p-4 rounded-xl border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] flex items-center gap-3 text-left hover:-translate-y-1 transition-transform">
            <div className="bg-[#2D1E12]/10 p-2.5 rounded-lg shrink-0">
                <History size={24} className="text-[#2D1E12]" />
            </div>
            <div>
                <p className="font-bold text-[#2D1E12]">Kenangan Abadi</p>
                <p className="text-sm text-[#2D1E12]/80 font-medium">Foto kesimpen & bisa dibuka kapan wae</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default NjawiLookHeader;
