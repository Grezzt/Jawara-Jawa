// @/components/CircularCTASection.tsx
"use client";
import React, { useRef } from "react";
import { useRouter } from "next/navigation";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { Download } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const CircularCTASection = () => {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGSVGElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // 1. Scroll-Driven Spin
    gsap.to(ringRef.current, {
      rotation: 360,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });

    // 2. Center Element Pop
    gsap.from(contentRef.current, {
      scale: 0.8,
      opacity: 0,
      duration: 1,
      ease: "elastic.out(1, 0.75)",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "center 70%",
      },
    });
  }, { scope: containerRef });

  // Text to repeat
  const text = " • GAK ISO JOWO GAK GAUL • SINAU SERU ORA KAKU • JOIN REVOLUSI JOWO";
  // Repeat it enough times to fill a large circle
  const repeatedText = Array(4).fill(text).join("");

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full bg-primary overflow-hidden flex items-center justify-center py-20"
    >
      {/* The Ring (Background Layer) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10 select-none">
        <svg
          ref={ringRef}
          className="w-[180vmax] h-[180vmax]"
          viewBox="0 0 1000 1000"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <path
              id="textCircle"
              d="M 500, 500 m -400, 0 a 400,400 0 1,1 800,0 a 400,400 0 1,1 -800,0"
            />
          </defs>
          <text width="500">
            <textPath
              xlinkHref="#textCircle"
              className="text-[48px] font-black uppercase fill-background tracking-[0.2em]"
              startOffset="0%"
              lengthAdjust="spacingAndGlyphs"
            >
              {repeatedText}
            </textPath>
          </text>
        </svg>
      </div>

      {/* The Core (Foreground Layer) */}
      <div ref={contentRef} className="relative z-10 text-center px-4 max-w-4xl">
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-surface mb-6 font-philosopher leading-tight drop-shadow-lg">
          Siap Jadi <br />
          <span className="text-background">Jagoan Jawa?</span>
        </h2>
        <p className="text-xl md:text-2xl text-background/90 mb-10 font-bold max-w-2xl mx-auto">
          Ribuan Gen Z udah mulai duluan. Giliranmu saiki!
        </p>
        <button
          onClick={() => router.push("/features")}
          className="group bg-white text-[#FF7F3F] px-8 md:px-12 py-6 rounded-full font-black text-xl md:text-3xl hover:scale-105 transition-transform shadow-[8px_8px_0px_0px_#2D1E12] flex items-center gap-4 mx-auto border-4 border-[#2D1E12] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_#2D1E12]"
        >
          <span>GAS SINAU SAIKI</span>
        </button>
      </div>
    </section>
  );
};

export default CircularCTASection;
