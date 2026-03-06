// @/components/HeroTryon.tsx
"use client";
import { Play, LineSquiggle, Library } from "lucide-react";
import { useRef, useEffect, useState, useCallback, useMemo } from "react";
import { gsap } from "gsap";
// import Image from "next/image";
import Link from "next/link";
import { tryOnCards } from "@/data/tryOnCards";

const HeroTryon = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<gsap.core.Tween | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);

  const duplicatedCards = useMemo(
    () => [...tryOnCards, ...tryOnCards],
    [tryOnCards],
  );

  const handlePlayGame = useCallback((cardId: number, title: string) => {
    console.log(`Launching game for: ${title} (ID: ${cardId})`);
  }, []);

  // Throttle the checkCurrentCard function to improve performance
  const checkCurrentCard = useCallback(() => {
    if (!scrollContainerRef.current) return;

    const container = scrollContainerRef.current;
    const containerRect = container.getBoundingClientRect();
    const containerCenter = containerRect.top + containerRect.height / 2;

    let closestIndex = 0;
    let closestDistance = Infinity;

    cardRefs.current.forEach((cardRef, index) => {
      if (cardRef) {
        const cardRect = cardRef.getBoundingClientRect();
        const cardCenter = cardRect.top + cardRect.height / 2;
        const distance = Math.abs(cardCenter - containerCenter);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      }
    });

    setCurrentCardIndex(closestIndex);
  }, []);

  const handleCardMouseEnter = useCallback((index: number) => {
    const video = videoRefs.current[index];
    if (video && video.readyState >= 2) {
      // Only play if video is loaded
      video.play().catch(() => {
        // Handle play error silently
      });
    }
  }, []);

  const handleCardMouseLeave = useCallback((index: number) => {
    const video = videoRefs.current[index];
    if (video) {
      video.pause();
    }
  }, []);

  const handleContainerMouseEnter = useCallback(() => {
    if (animationRef.current) {
      gsap.to(animationRef.current, {
        timeScale: 0,
        duration: 0.5,
        ease: "power2.out",
      });
    }
  }, []);

  const handleContainerMouseLeave = useCallback(() => {
    if (animationRef.current) {
      gsap.to(animationRef.current, {
        timeScale: 1,
        duration: 0.5,
        ease: "power2.out",
      });
    }
  }, []);

  useEffect(() => {
    if (scrollContainerRef.current) {
      // Use will-change CSS property for better performance
      scrollContainerRef.current.style.willChange = "transform";

      // Create infinite vertical scroll animation with reduced frequency updates
      animationRef.current = gsap.to(scrollContainerRef.current, {
        y: "-50%",
        duration: 25,
        ease: "none",
        repeat: -1,
        // Reduce frequency of checkCurrentCard calls
        onUpdate: () => {
          if (Math.random() < 0.1) {
            // Only call 10% of the time
            checkCurrentCard();
          }
        },
      });

      const container = scrollContainerRef.current;
      container.addEventListener("mouseenter", handleContainerMouseEnter, {
        passive: true,
      });
      container.addEventListener("mouseleave", handleContainerMouseLeave, {
        passive: true,
      });

      checkCurrentCard();

      return () => {
        if (animationRef.current) {
          animationRef.current.kill();
        }
        if (scrollContainerRef.current) {
          scrollContainerRef.current.style.willChange = "auto";
        }
        container.removeEventListener("mouseenter", handleContainerMouseEnter);
        container.removeEventListener("mouseleave", handleContainerMouseLeave);
      };
    }
  }, [checkCurrentCard, handleContainerMouseEnter, handleContainerMouseLeave]);

  return (
    <section className="relative min-h-screen bg-linear-to-br from-slate-50 to-slate-100 overflow-hidden">
      <div className="container mx-auto px-30 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-screen">
          {/* Left Side - Content */}
          <div className="w-full flex flex-col justify-center space-y-8">
            <div className="space-y-6">
              <div className="w-fit flex items-center gap-x-4 px-4 py-2 bg-gray-50 border border-black/10 rounded-full">
                <div className="w-2 h-2 bg-green-500 rounded-full shadow-lg shadow-green-500/50 animate-pulse"></div>
                <span className="text-black/80">AI untuk aksara siap</span>
              </div>

              <h1 className="text-5xl lg:text-6xl text-slate-900 leading-tight">
                Rasakan
                <span className="text-primary block font-bold">Pengalaman</span>
                Aksara Batak
              </h1>

              <p className="text-xl text-slate-600 leading-relaxed max-w-lg">
                Pilih tipe pembelajaran aksara pada opsi di samping ini.
                Pelajari hingga mahir menulis aksara batak dengan cara yang
                menyenangkan dan interaktif dengan AI.
              </p>
            </div>

            <div className="flex items-center gap-x-4">
              <Link
                href="/tryon/challenge"
                className="group relative overflow-hidden flex items-center gap-x-2 bg-primary/10 border border-primary/15 px-4 py-2 rounded-full hover:bg-primary transition-colors cursor-pointer"
              >
                <LineSquiggle
                  size={16}
                  className="absolute -left-6 group-hover:left-4 text-white transition-all duration-300 ease-out"
                />
                <span className="group-hover:text-white group-hover:font-bold group-hover:ml-5 text-primary font-medium transition-all duration-300">
                  Ikuti tantangan
                </span>
              </Link>
              <Link
                href="/tryon/practice"
                className="group relative overflow-hidden flex items-center gap-x-2 bg-gray-100 border border-gray-200 px-4 py-2 rounded-full hover:bg-gray-600 transition-colors cursor-pointer"
              >
                <Library
                  size={16}
                  className="absolute -left-6 group-hover:left-4 text-white transition-all duration-300 ease-out"
                />
                <span className="group-hover:text-white group-hover:font-bold group-hover:ml-5 text-gray-600 font-medium transition-all duration-300">
                  Mulai latihan
                </span>
              </Link>
            </div>
          </div>

          {/* Right Side - Animated Cards */}
          <div className="relative h-screen flex justify-center items-center">
            <div className="relative w-full h-full overflow-hidden">
              {/* Gradient overlays */}
              <div className="absolute top-0 left-0 right-0 h-20 bg-linear-to-b from-slate-100 to-transparent z-20 pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 right-0 h-20 bg-linear-to-t from-slate-100 to-transparent z-20 pointer-events-none"></div>

              {/* Moving container */}
              <div
                ref={scrollContainerRef}
                className="flex flex-col gap-y-6 py-4 items-center cursor-pointer"
                style={{ willChange: "transform" }}
              >
                {duplicatedCards.map((card, index) => (
                  <div
                    key={`${card.id}-${index}`}
                    ref={(el) => {
                      cardRefs.current[index] = el;
                    }}
                    className="w-3/4 bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 transform hover:scale-105 shrink-0"
                    style={{
                      height: "440px",
                      willChange: "transform, box-shadow", // Optimize for hover animations
                    }}
                    onMouseEnter={() => handleCardMouseEnter(index)}
                    onMouseLeave={() => handleCardMouseLeave(index)}
                  >
                    {/* Image Section with Video Animation */}
                    <div className="relative h-68 flex items-center justify-center">
                      <video
                        ref={(el) => {
                          videoRefs.current[index] = el;
                        }}
                        className="absolute inset-0 w-full h-full object-cover"
                        muted
                        loop
                        playsInline
                        preload="metadata" // Only load metadata initially
                        style={{ willChange: "opacity" }}
                      >
                        <source src={card.animation} type="video/webm" />
                      </video>
                      <div className="absolute top-4 right-4 z-10">
                        <div className="bg-rose-100 text-rose-600 px-3 py-1 rounded-full text-sm font-medium border border-rose-200">
                          {card.difficulty}
                        </div>
                      </div>
                      <Link
                        href={card.linkTo}
                        className="absolute group flex items-center justify-center -bottom-4 right-8 left-auto gap-2 bg-primary hover:bg-rose-700 text-white p-3 rounded-full transition-all duration-300 transform hover:scale-110 w-12 h-12 cursor-pointer hover:shadow-lg hover:shadow-primary/30"
                        style={{ willChange: "transform, background-color" }}
                      >
                        <Play
                          size={16}
                          className="transition-transform fill-current"
                        />
                      </Link>
                    </div>

                    {/* Content Section */}
                    <div
                      className="p-8 space-y-4 flex flex-col justify-between"
                      style={{ height: "124px" }}
                    >
                      <div>
                        <h3 className="text-3xl font-bold text-slate-900 mb-2">
                          {card.title}
                        </h3>
                        <p className="text-lg text-slate-600 leading-relaxed line-clamp-2">
                          {card.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroTryon;
