"use client";

import { useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

export default function InitialLoader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const isoRef = useRef<HTMLSpanElement>(null);
  const jowoRef = useRef<HTMLSpanElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const shuffleTlRef = useRef<gsap.core.Timeline | null>(null);

  // Handle Window Load
  useEffect(() => {
    const handleLoad = () => {
      setIsLoaded(true);
    };

    if (document.readyState === "complete") {
      // If already loaded, wait a bit to show animation
      setTimeout(() => setIsLoaded(true), 2500);
    } else {
      // Ensure minimum display time of 2.5s
      const minTimePromise = new Promise((resolve) => setTimeout(resolve, 2500));
      const loadPromise = new Promise((resolve) => {
        window.addEventListener("load", resolve);
      });

      Promise.all([minTimePromise, loadPromise]).then(() => {
        setIsLoaded(true);
      });
    }

    return () => {
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  useGSAP(() => {
    const tl = gsap.timeline();

    // 1. Float up text
    // Optimize for performance
    gsap.set(textRef.current, { willChange: "transform" });
    
    tl.fromTo(textRef.current,
      { y: "100vh" },
      { y: 0, duration: 1.0, ease: "power3.out", force3D: true }
    );

    // 2. Shuffle Animation Loop
    if (isoRef.current && jowoRef.current && textRef.current) {
        // Start shuffle after float up
        tl.call(() => {
            // Add repeatDelay for the pause between cycles
            const shuffleTl = gsap.timeline({ repeat: -1, repeatDelay: 0.25 });
            shuffleTlRef.current = shuffleTl;
            
            const duration = 0.7;
            const scaleMin = 0.85;
            const scaleMax = 1.15;

            // Calculate exact distances for perfect centering
            const isoWidth = isoRef.current!.offsetWidth;
            const jowoWidth = jowoRef.current!.offsetWidth;
            const gapStyle = window.getComputedStyle(textRef.current!).gap;
            const gap = parseFloat(gapStyle) || 16; // Fallback to 16px if fails
            
            const isoMove = jowoWidth + gap;
            const jowoMove = isoWidth + gap;
            
            // Phase 1: Iso moves Right (Behind), Jowo moves Left (Front)
            shuffleTl
                .set(isoRef.current, { zIndex: 0 }, "phase1")
                .set(jowoRef.current, { zIndex: 10 }, "phase1")
                
                // Movement (Use x pixels instead of xPercent)
                .to(isoRef.current, { x: isoMove, duration: duration, ease: "power2.inOut" }, "phase1")
                .to(jowoRef.current, { x: -jowoMove, duration: duration, ease: "power2.inOut" }, "phase1")
                
                // Scale & Color (Iso goes back)
                .to(isoRef.current, { scale: scaleMin, color: "#FF7F3F", duration: duration/2, ease: "sine.out", yoyo: true, repeat: 1 }, "phase1")
                // Scale & Color (Jowo comes front)
                .to(jowoRef.current, { scale: scaleMax, color: "#2D1E12", duration: duration/2, ease: "sine.out", yoyo: true, repeat: 1 }, "phase1")
                
                // Phase 2: Iso moves Left (Front), Jowo moves Right (Behind)
                .set(isoRef.current, { zIndex: 10 }, "phase2")
                .set(jowoRef.current, { zIndex: 0 }, "phase2")
                
                // Movement (Return to 0)
                .to(isoRef.current, { x: 0, duration: duration, ease: "power2.inOut" }, "phase2")
                .to(jowoRef.current, { x: 0, duration: duration, ease: "power2.inOut" }, "phase2")
                
                // Scale & Color (Iso comes front)
                .to(isoRef.current, { scale: scaleMax, color: "#2D1E12", duration: duration/2, ease: "sine.out", yoyo: true, repeat: 1 }, "phase2")
                // Scale & Color (Jowo goes back)
                .to(jowoRef.current, { scale: scaleMin, color: "#FF7F3F", duration: duration/2, ease: "sine.out", yoyo: true, repeat: 1 }, "phase2");
        });
    }

  }, { scope: containerRef });

  useGSAP(() => {
      if (isLoaded && containerRef.current) {
          const runExitAnimation = () => {
              const tl = gsap.timeline();
              
              // 3. Text Fade Out
              tl.to(textRef.current, {
                  opacity: 0,
                  scale: 1.5,
                  filter: "blur(10px)",
                  duration: 0.6,
                  ease: "power2.in"
              })
              // 4. Mask Reveal (Center to Outside)
              .to(containerRef.current, {
                  "--mask-radius": "150%",
                  duration: 1.2,
                  ease: "power2.inOut",
                  onComplete: () => {
                      if (containerRef.current) {
                          containerRef.current.style.display = "none";
                      }
                  }
              }, "-=0.2");
          };

          if (shuffleTlRef.current) {
              // Gracefully stop the shuffle: finish current cycle then stop
              shuffleTlRef.current.repeat(0);
              shuffleTlRef.current.eventCallback("onComplete", runExitAnimation);
          } else {
              runExitAnimation();
          }
      }
  }, [isLoaded]);

  return (
    <div 
        ref={containerRef} 
        className="fixed inset-0 z-[60] bg-[#FFF5E4] flex items-center justify-center pointer-events-none"
        style={{ 
            // Initial mask state: fully visible (transparent 0%, black 0%)
            // We animate --mask-radius to 150%
            maskImage: "radial-gradient(circle, transparent var(--mask-radius, 0%), black var(--mask-radius, 0%))",
            WebkitMaskImage: "radial-gradient(circle, transparent var(--mask-radius, 0%), black var(--mask-radius, 0%))"
        }}
    >
        <div ref={textRef} className="text-6xl md:text-8xl font-bold font-philosopher text-[#2D1E12] flex gap-4 p-4">
            <span ref={isoRef} className="inline-block relative">Iso</span>
            <span ref={jowoRef} className="inline-block relative text-[#FF7F3F]">Jowo</span>
        </div>
    </div>
  );
}
