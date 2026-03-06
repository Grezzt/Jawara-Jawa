// @/components/FeatureBentoGrid.tsx
"use client";
import React, { useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Camera, PenTool, Gamepad2, MessageCircle, BrainCircuit } from "lucide-react";

// Register ScrollTrigger
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const features = [
  {
    id: 1,
    title: "Njawi Look",
    description: "Ubah gayamu jadi lebih Njawi dengan AI.",
    icon: <Camera size={32} />,
    color: "bg-white border-2 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] hover:shadow-[4px_4px_0px_0px_#2D1E12]",
    textColor: "text-[#2D1E12]",
    iconBg: "bg-[#FF7F3F]/20 text-[#FF7F3F]",
    className: "col-span-12 md:col-span-8 row-span-2 min-h-[300px]", // Large
    href: "/njawi-look",
  },
  {
    id: 2,
    title: "Aksara Lab",
    description: "Latihan nulis aksara Jawa digital.",
    icon: <PenTool size={32} />,
    color: "bg-[#FFC857] border-2 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] hover:shadow-[4px_4px_0px_0px_#2D1E12]",
    textColor: "text-[#2D1E12]",
    iconBg: "bg-[#2D1E12]/10 text-[#2D1E12]",
    className: "col-span-12 md:col-span-4 row-span-2 min-h-[300px]", // Tall
    href: "/aksara-lab",
  },
  {
    id: 3,
    title: "Pepak Battle",
    description: "Adu wawasan Jowo bareng temen.",
    icon: <Gamepad2 size={32} />,
    color: "bg-[#2D1E12] border-2 border-[#2D1E12] shadow-[8px_8px_0px_0px_#FF7F3F] hover:shadow-[4px_4px_0px_0px_#FF7F3F]",
    textColor: "text-[#FFF5E4]",
    iconBg: "bg-[#FFF5E4]/10 text-[#FFC857]",
    className: "col-span-12 md:col-span-4 min-h-[200px]",
    href: "/pepak-battle",
  },
  {
    id: 4,
    title: "Auto Alus",
    description: "Terjemahin Ngoko ke Krama Inggil instan.",
    icon: <MessageCircle size={32} />,
    color: "bg-[#FF7F3F] border-2 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] hover:shadow-[4px_4px_0px_0px_#2D1E12]",
    textColor: "text-white",
    iconBg: "bg-white/20 text-white",
    className: "col-span-12 md:col-span-4 min-h-[200px]",
    href: "/auto-alus",
  },
  {
    id: 5,
    title: "Flash Jowo",
    description: "Hafalan kosa kata makin seru.",
    icon: <BrainCircuit size={32} />,
    color: "bg-[#FFF5E4] border-2 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] hover:shadow-[4px_4px_0px_0px_#2D1E12]",
    textColor: "text-[#2D1E12]",
    iconBg: "bg-[#2D1E12]/10 text-[#2D1E12]",
    className: "col-span-12 md:col-span-4 min-h-[200px]",
    href: "/flash-jowo",
  },
];

export default function FeatureBentoGrid() {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".bento-card", {
      scrollTrigger: {
        trigger: gridRef.current,
        start: "top 80%",
      },
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: "power3.out",
      clearProps: "all",
    });
  }, { scope: gridRef });

  return (
    <div ref={gridRef} className="grid grid-cols-12 gap-6 p-4 max-w-7xl mx-auto w-full">
      {features.map((feature) => (
        <Link
          key={feature.id}
          href={feature.href}
          className={`bento-card relative p-8 rounded-[2rem] overflow-hidden transition-all hover:-translate-y-1 hover:translate-x-1 cursor-pointer flex flex-col ${feature.color} ${feature.className} ${feature.textColor}`}
        >
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div className={`mb-4 p-3 w-fit rounded-2xl backdrop-blur-sm ${feature.iconBg}`}>
              {feature.icon}
            </div>
            <div>
              <h3 className="text-2xl font-bold font-philosopher mb-2">{feature.title}</h3>
              <p className="text-sm opacity-90 font-gilroy font-medium leading-relaxed">{feature.description}</p>
            </div>
          </div>
          {/* Decorative background elements */}
          <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        </Link>
      ))}
    </div>
  );
}
