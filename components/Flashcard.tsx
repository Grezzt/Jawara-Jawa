"use client";

import Image from "next/image";
import type { KataJawa, Tingkatan } from "@/data/kosaKataJawa";
import { Volume2 } from "lucide-react";

const levelLabels: Record<Tingkatan, string> = {
  indo: "Indonesia",
  ngoko: "Ngoko",
  krama: "Krama",
  kramaInggil: "Krama Inggil",
};

const levelStyles: Record<Tingkatan, string> = {
  indo: "bg-[#FFC857] text-[#2D1E12]",
  ngoko: "bg-[#FFF5E4] text-[#2D1E12]",
  krama: "bg-[#FF7F3F] text-white",
  kramaInggil: "bg-[#2D1E12] text-[#FFF5E4]",
};

export function Flashcard({ data, isLoading = false }: { data: KataJawa; isLoading?: boolean }) {
  const handlePlay = (level: Tingkatan) => {
    if (isLoading) return;
    const src = data.audio[level];
    if (!src) return;
    new Audio(src).play();
  };

  if (isLoading) {
    return (
      <div className="w-full max-w-4xl mx-auto bg-white rounded-[2.5rem] border-4 border-[#2D1E12] shadow-[12px_12px_0px_0px_#2D1E12] overflow-hidden flex flex-col md:flex-row animate-pulse">
        {/* Skeleton Image */}
        <div className="w-full md:w-5/12 aspect-square md:aspect-auto bg-gray-200 border-b-4 md:border-b-0 md:border-r-4 border-[#2D1E12]" />

        {/* Skeleton Content */}
        <div className="w-full md:w-7/12 p-6 md:p-8 flex flex-col justify-center gap-4 bg-white">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="flex items-center justify-between p-4 rounded-2xl border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] bg-gray-50"
            >
              <div className="flex flex-col gap-2 w-full">
                <div className="h-3 w-16 bg-gray-200 rounded-full" />
                <div className="h-6 w-32 bg-gray-300 rounded-full" />
              </div>
              <div className="h-10 w-10 rounded-xl bg-gray-200" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-[2.5rem] border-4 border-[#2D1E12] shadow-[12px_12px_0px_0px_#2D1E12] overflow-hidden flex flex-col md:flex-row">
      {/* Gambar Section */}
      <div className="relative w-full md:w-5/12 aspect-square md:aspect-auto bg-slate-100 border-b-4 md:border-b-0 md:border-r-4 border-[#2D1E12]">
        <Image
          src={data.imageUrl}
          alt={data.indo}
          fill
          className="object-cover"
        />
      </div>

      {/* Content Section */}
      <div className="w-full md:w-7/12 p-6 md:p-8 flex flex-col justify-center gap-4 bg-white">
        {(["indo", "ngoko", "krama", "kramaInggil"] as Tingkatan[]).map((lv) => {
            const text = lv === "indo" ? data.indo : lv === "ngoko" ? data.ngoko : lv === "krama" ? data.krama : data.kramaInggil;
            
            return (
            <div 
                key={lv} 
                className={`flex items-center justify-between p-4 rounded-2xl border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#2D1E12] ${levelStyles[lv]}`}
            >
                <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-80 mb-1">{levelLabels[lv]}</span>
                <span className="text-xl md:text-2xl font-bold font-philosopher leading-none">
                    {text}
                </span>
                </div>
                
                <button
                onClick={() => handlePlay(lv)}
                className="p-3 rounded-xl bg-black/10 hover:bg-black/20 transition-colors active:scale-95"
                title={`Putar suara ${levelLabels[lv]}`}
                >
                <Volume2 size={20} />
                </button>
            </div>
            );
        })}
      </div>
    </div>
  );
}
