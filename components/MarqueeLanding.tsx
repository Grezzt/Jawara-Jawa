"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

export default function MarqueeLanding() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.to(marqueeRef.current, {
      xPercent: -50,
      repeat: -1,
      duration: 40, // Slower duration
      ease: "linear",
    });
  });

  return (
    <div className="relative w-full bg-[#2D1E12] py-4 overflow-hidden -rotate-2 z-20 border-y-4 border-[#FF7F3F]">
      <div ref={marqueeRef} className="flex whitespace-nowrap w-fit">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="flex items-center gap-8 mx-4 text-[#FFF5E4] font-bold text-2xl uppercase tracking-wider">
            <span>Nulis Aksara</span>
            <span className="text-[#FF7F3F]">★</span>
            <span>Ngomong Alus</span>
            <span className="text-[#FF7F3F]">★</span>
            <span>OOTD Jawi</span>
            <span className="text-[#FF7F3F]">★</span>
            <span>Tembang Chill</span>
            <span className="text-[#FF7F3F]">★</span>
          </div>
        ))}
      </div>
    </div>
  );
}
