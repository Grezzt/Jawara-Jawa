"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Play, Users, Sparkles } from "lucide-react";

export default function HeroContent() {
  const heroRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".hero-text", {
      y: 100,
      opacity: 0,
      duration: 1.5,
      stagger: 0.2,
      ease: "power4.out",
    });
  }, { scope: heroRef });

  return (
    <div ref={heroRef} className="w-full lg:w-1/2 px-6 lg:px-20 z-10 flex flex-col justify-center h-full pt-20 lg:pt-0">
      
      <h1 className="hero-text text-6xl lg:text-8xl font-bold text-[#2D1E12] leading-[0.9] mb-8 font-philosopher tracking-tighter">
        Sinau Seru, <br />
        <span className="text-[#FF7F3F] italic">
          Ora Kaku
        </span>
      </h1>
      
      <p className="hero-text text-xl text-[#2D1E12]/80 mb-10 max-w-md leading-relaxed font-medium">
        Belajar Bahasa Jawa cara Gen Z. Mulai dari nol sampai jadi master tata krama, kabeh ono neng kene!
      </p>
      
      <div className="hero-text flex flex-col sm:flex-row items-center gap-4">
        <Link 
          href="/features"
          className="w-full sm:w-auto bg-[#FF7F3F] text-white px-8 py-4 rounded-xl font-bold text-lg border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#2D1E12] transition-all flex items-center justify-center gap-2"
        >
          Mulai Sinau
          <Play size={20} fill="currentColor" />
        </Link>
        <Link 
          href="/about"
          className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-[#2D1E12] border-2 border-[#2D1E12] hover:bg-[#2D1E12]/5 transition-colors flex items-center justify-center gap-2"
        >
          <Sparkles size={20} />
          Tentang Aplikasi
        </Link>
      </div>
    </div>
  );
}
