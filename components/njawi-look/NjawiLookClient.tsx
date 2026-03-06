"use client";

import dynamic from "next/dynamic";

const NjawiLookCamera = dynamic(
  () => import("@/components/NjawiLookCamera"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full aspect-video bg-[#FFF5E4] border-2 border-[#2D1E12] rounded-xl flex items-center justify-center">
        <div className="text-center text-[#2D1E12]">
          <p className="text-lg font-semibold animate-pulse">Mbukak Kamera...</p>
          <p className="text-sm">Sabar ya, lagi nyiapke studio fotomu.</p>
        </div>
      </div>
    ),
  }
);

export default function NjawiLookClient() {
  return <NjawiLookCamera />;
}
