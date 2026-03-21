"use client";

import { useState, useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import Link from "next/link";

export default function NavbarLanding() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileFeaturesOpen, setIsMobileFeaturesOpen] = useState(false);

  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node) &&
        hamburgerRef.current &&
        !hamburgerRef.current.contains(event.target as Node)
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-50 bg-[#2D1E12]/90 backdrop-blur-md border border-[#FF7F3F]/30 rounded-full px-6 py-3 flex items-center justify-between shadow-lg">
      <Link href="/" className="text-2xl font-bold text-white font-philosopher">
        JawaraJawa
      </Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-8 text-white/90 font-medium">
        {/* Fitur Dropdown */}
        <div
          className="relative group"
          onMouseEnter={() => setIsDropdownOpen(true)}
          onMouseLeave={() => setIsDropdownOpen(false)}
        >
          <button className="flex items-center gap-1 hover:text-[#FFC857] transition-colors focus:outline-none py-2">
            Fitur <ChevronDown size={16} className={`transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Dropdown Menu */}
          <div className={`absolute top-full left-0 mt-2 w-48 bg-[#2D1E12] border border-[#FF7F3F]/30 rounded-xl shadow-xl overflow-hidden transition-all duration-200 origin-top ${isDropdownOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}>
            <div className="flex flex-col py-2">
              <Link href="/features" className="px-4 py-2 hover:bg-white/10 hover:text-[#FF7F3F] transition-colors text-sm">Semua Fitur</Link>
              <div className="h-px bg-white/10 my-1 mx-2"></div>
              <Link href="/njawi-look" className="px-4 py-2 hover:bg-white/10 hover:text-[#FF7F3F] transition-colors text-sm">Njawi Look</Link>
              <Link href="/aksara-lab" className="px-4 py-2 hover:bg-white/10 hover:text-[#FF7F3F] transition-colors text-sm">Aksara Lab</Link>
              <Link href="/pepak-battle" className="px-4 py-2 hover:bg-white/10 hover:text-[#FF7F3F] transition-colors text-sm">Pepak Battle</Link>
              <Link href="/auto-alus" className="px-4 py-2 hover:bg-white/10 hover:text-[#FF7F3F] transition-colors text-sm">Auto Alus</Link>
              <Link href="/flash-jowo" className="px-4 py-2 hover:bg-white/10 hover:text-[#FF7F3F] transition-colors text-sm">Flash Jowo</Link>
              <Link href="/tembang-macapat" className="px-4 py-2 hover:bg-white/10 hover:text-[#FF7F3F] transition-colors text-sm">Tembang Macapat</Link>
              <Link href="/tanding-jowo" className="px-4 py-2 hover:bg-white/10 hover:text-[#FF7F3F] transition-colors text-sm">Tanding Jowo</Link>
            </div>
          </div>
        </div>

        <Link href="/#alasan" className="hover:text-[#FFC857] transition-colors">Alasan</Link>
        <Link href="/about" className="hover:text-[#FFC857] transition-colors">Tentang</Link>
      </div>

      {/* Desktop CTA */}
      <Link href="/features" className="hidden md:block bg-gradient-to-r from-[#FF7F3F] to-[#FFC857] text-[#2D1E12] px-6 py-2 rounded-full font-bold hover:scale-105 transition-transform shadow-lg shadow-orange-500/20">
        Mulai Sinau
      </Link>

      {/* Mobile Hamburger (2 Lines) */}
      <button
        ref={hamburgerRef}
        className="md:hidden flex flex-col justify-center items-center gap-1.5 w-8 h-8 focus:outline-none"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <span className={`w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-1' : ''}`}></span>
        <span className={`w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-1' : ''}`}></span>
      </button>

      {/* Mobile Menu Dropdown */}
      <div
        ref={mobileMenuRef}
        className={`absolute top-full left-0 mt-4 w-full bg-[#2D1E12]/95 backdrop-blur-md border border-[#FF7F3F]/30 rounded-2xl p-4 flex flex-col gap-2 transition-all duration-300 origin-top md:hidden ${isMobileMenuOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}
      >
        {/* Mobile Features Accordion */}
        <div>
            <button 
                onClick={() => setIsMobileFeaturesOpen(!isMobileFeaturesOpen)}
                className="flex items-center justify-between w-full text-white/90 font-medium py-2 px-2 hover:bg-white/5 rounded-lg transition-colors"
            >
                Fitur <ChevronDown size={16} className={`transition-transform duration-200 ${isMobileFeaturesOpen ? 'rotate-180' : ''}`} />
            </button>
            <div className={`overflow-hidden transition-all duration-300 ${isMobileFeaturesOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="flex flex-col pl-4 py-1 space-y-1 border-l border-white/10 ml-4 mt-1">
                    <Link href="/features" className="px-4 py-2 text-white/70 hover:text-[#FF7F3F] text-sm block">Semua Fitur</Link>
                    <Link href="/njawi-look" className="px-4 py-2 text-white/70 hover:text-[#FF7F3F] text-sm block">Njawi Look</Link>
                    <Link href="/aksara-lab" className="px-4 py-2 text-white/70 hover:text-[#FF7F3F] text-sm block">Aksara Lab</Link>
                    <Link href="/pepak-battle" className="px-4 py-2 text-white/70 hover:text-[#FF7F3F] text-sm block">Pepak Battle</Link>
                    <Link href="/auto-alus" className="px-4 py-2 text-white/70 hover:text-[#FF7F3F] text-sm block">Auto Alus</Link>
                    <Link href="/flash-jowo" className="px-4 py-2 text-white/70 hover:text-[#FF7F3F] text-sm block">Flash Jowo</Link>
                    <Link href="/tembang-macapat" className="px-4 py-2 text-white/70 hover:text-[#FF7F3F] text-sm block">Tembang Macapat</Link>
                    <Link href="/tanding-jowo" className="px-4 py-2 text-white/70 hover:text-[#FF7F3F] text-sm block"> Tanding Jowo</Link>
                </div>
            </div>
        </div>

        <Link href="/#alasan" className="text-white/90 font-medium py-2 px-2 hover:bg-white/5 rounded-lg transition-colors">Alasan</Link>
        <Link href="/about" className="text-white/90 font-medium py-2 px-2 hover:bg-white/5 rounded-lg transition-colors">Tentang</Link>
        
        <div className="h-px bg-white/10 my-2"></div>
        
        <Link href="/features" className="bg-gradient-to-r from-[#FF7F3F] to-[#FFC857] text-[#2D1E12] px-6 py-2 rounded-full font-bold hover:scale-105 transition-transform shadow-lg shadow-orange-500/20 text-center">
            Mulai Sinau
        </Link>
      </div>
    </nav>
  );
}
