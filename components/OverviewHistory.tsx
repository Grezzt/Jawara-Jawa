// @/components/OverviewHistory.tsx
"use client";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { historyData } from "@/data/historyData";

const OverviewHistory = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<gsap.core.Tween | null>(null);

  // Duplicate the data for seamless loop
  const duplicatedData = [...historyData, ...historyData];

  useEffect(() => {
    if (scrollContainerRef.current) {
      // Create infinite horizontal scroll animation from right to left
      animationRef.current = gsap.to(scrollContainerRef.current, {
        x: "-50%",
        duration: 15,
        ease: "none",
        repeat: -1,
      });

      // Add hover event listeners
      const container = scrollContainerRef.current;

      const handleMouseEnter = () => {
        if (animationRef.current) {
          gsap.to(animationRef.current, {
            timeScale: 0,
            duration: 0.5,
            ease: "power2.out",
          });
        }
      };

      const handleMouseLeave = () => {
        if (animationRef.current) {
          gsap.to(animationRef.current, {
            timeScale: 1,
            duration: 0.5,
            ease: "power2.out",
          });
        }
      };

      container.addEventListener("mouseenter", handleMouseEnter);
      container.addEventListener("mouseleave", handleMouseLeave);

      // Cleanup
      return () => {
        if (animationRef.current) {
          animationRef.current.kill();
        }
        container.removeEventListener("mouseenter", handleMouseEnter);
        container.removeEventListener("mouseleave", handleMouseLeave);
      };
    }
  }, []);

  return (
    <section
      className="relative min-h-[60vh] px-4 sm:px-8 md:px-16 lg:px-40 py-16 lg:py-20 flex items-center overflow-hidden"
      style={{
        background:
          "linear-gradient(281deg, #351817 0%, rgba(53, 24, 23, 0.80) 50%, #000 100%)",
      }}
    >
      <div className="flex flex-col gap-y-4 sm:gap-y-6 w-full relative z-32">
        <div className="flex flex-col gap-y-1 sm:gap-y-2">
          <h2 className="text-4xl sm:text-3xl md:text-5xl lg:text-5xl xl:text-6xl text-white">
            Aksara Jawa
          </h2>
          <h2 className="text-4xl sm:text-3xl md:text-5xl lg:text-5xl xl:text-6xl font-bold text-secondary">
            Punya Cerita!
          </h2>
        </div>
        <p className="text-sm sm:text-base md:text-lg text-white/60 max-w-xs sm:max-w-md">
          Telusuri perjalanan panjang aksara Jawa, sebuah warisan tulisan kuno
          yang hidup hingga kini
        </p>

        <div className="group relative w-fit sm:w-fit overflow-hidden flex items-center justify-center sm:justify-start gap-x-2 bg-white/10 border border-white/15 px-4 py-2.5 sm:py-2 rounded-full hover:bg-white/20 transition-all duration-500 cursor-pointer">
          <span className="group-hover:text-white group-hover:mr-5 sm:group-hover:mr-5 text-white/80 group-hover:font-bold transition-all duration-500 ease-out text-sm sm:text-base">
            Pelajari lebih lanjut
          </span>
          <ArrowRight
            size={16}
            className="absolute -right-6 group-hover:right-4 text-white transition-all duration-500 ease-out"
          />
        </div>

        {/* Container with overflow hidden and relative positioning */}
        <div className="relative w-full overflow-hidden mt-4 sm:mt-6 md:mt-8">
          {/* Backdrop blur gradients for left edge */}
          <div className="absolute top-0 left-0 bottom-0 w-8 sm:w-12 md:w-16 lg:w-20 bg-linear-to-r from-[#341F1A] via-[#341F1A]/50 to-transparent backdrop-blur-sm z-10 pointer-events-none"></div>

          {/* Moving container */}
          <div
            ref={scrollContainerRef}
            className="flex gap-x-3 sm:gap-x-4 md:gap-x-6 py-3 sm:py-4 cursor-pointer"
          >
            {duplicatedData.map((item, index) => (
              <div
                key={index}
                className="flex flex-col gap-y-2 sm:gap-y-3 md:gap-y-4 w-[220px] sm:w-[260px] md:w-[300px] lg:w-md p-3 sm:p-4 bg-white/5 border border-white/10 rounded-lg shrink-0 transition-all duration-300 hover:bg-white/10"
              >
                <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl text-white font-bold">
                  {item.title}
                </h3>
                <p className="text-white/60 overflow-hidden line-clamp-4 sm:line-clamp-5 text-xs sm:text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Backdrop blur gradients for right edge */}
          <div className="absolute top-0 -right-3 bottom-0 w-8 sm:w-12 md:w-16 lg:w-20 bg-linear-to-l from-[#341F1A] via-[#341F1A]/50 to-transparent backdrop-blur-sm z-10 pointer-events-none"></div>
        </div>
      </div>
      <div className="hidden lg:block absolute top-0 -right-20 h-full w-1/2 overflow-hidden">
        <Image
          src="/section_history2.webp"
          alt="Kain Tradisional Jawa"
          width={200}
          height={0}
          className="relative top-0 right-0 min-h-screen! w-auto! object-cover z-33"
          priority={false}
        />
        <div className="absolute top-0 -right-4 bottom-0 w-[60%] bg-linear-to-l from-[#341F1A]/40 via-[#341F1A]/20 to-transparent backdrop-blur-sm z-10 pointer-events-none"></div>
      </div>

      {/* Tablet Background Image */}
      <div className="hidden sm:block absolute lg:hidden -top-30 -right-30 h-full overflow-hidden">
        <Image
          src="/sh_mobile_right.webp"
          alt="Kain Tradisional Jawa"
          width={300}
          height={0}
          className="relative top-0 left-0 min-h-[60vh] w-auto! object-cover z-30"
          priority={false}
        />
      </div>
      {/* Mobile Background Image */}
      <div className="block sm:hidden absolute -top-18 -right-10 h-full w-full overflow-hidden">
        <Image
          src="/raw_sh_mobile_right.webp"
          alt="Kain Tradisional Jawa"
          width={400}
          height={0}
          className="relative top-0 left-0 h-full! w-auto! object-cover z-30"
          priority={false}
        />
      </div>
    </section>
  );
};

export default OverviewHistory;
