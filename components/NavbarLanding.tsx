"use client";
// components/NavbarLanding.tsx — Updated with auth state

import { useState, useEffect, useRef } from "react";
import { ChevronDown, LogIn, User, LogOut, Settings, Shield } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import dynamic from "next/dynamic";

const AuthModal = dynamic(() => import("@/components/auth/AuthModal"), { ssr: false });
const UsernameSetupModal = dynamic(() => import("@/components/auth/UsernameSetupModal"), { ssr: false });

export default function NavbarLanding() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileFeaturesOpen, setIsMobileFeaturesOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  const {
    user, profile, loading, displayName, isGuest,
    showAuthModal, showUsernameSetup,
    setShowAuthModal, setShowUsernameSetup,
    signOut,
  } = useAuth();

  // Logged-in state covers both real users AND guest sessions
  const isLoggedIn = !!user || isGuest;

  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const userDropdownRef = useRef<HTMLDivElement>(null);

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
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target as Node)) {
        setIsUserDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const avatarUrl = profile?.avatar_url;
  const initials = displayName.charAt(0).toUpperCase();

  return (
    <>
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-50 bg-[#2D1E12]/90 backdrop-blur-md border border-[#FF7F3F]/30 rounded-full px-6 py-3 flex items-center justify-between shadow-lg">
        <Link href="/" className="text-2xl font-bold text-white font-philosopher">
          IsoJowo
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
              Fitur <ChevronDown size={16} className={`transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`} />
            </button>
            <div className={`absolute top-full left-0 mt-2 w-48 bg-[#2D1E12] border border-[#FF7F3F]/30 rounded-xl shadow-xl overflow-hidden transition-all duration-200 origin-top ${isDropdownOpen ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"}`}>
              <div className="flex flex-col py-2">
                <Link href="/features" className="px-4 py-2 hover:bg-white/10 hover:text-[#FF7F3F] transition-colors text-sm">Semua Fitur</Link>
                <div className="h-px bg-white/10 my-1 mx-2" />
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

        {/* Desktop Right Section */}
        <div className="hidden md:flex items-center gap-3">
          {!loading && !isLoggedIn ? (
            <>
              <button
                onClick={() => setShowAuthModal(true)}
                className="flex items-center gap-2 text-white/90 hover:text-[#FFC857] font-medium transition-colors"
              >
                <LogIn size={16} />
                Masuk
              </button>
              <Link href="/features" className="bg-gradient-to-r from-[#FF7F3F] to-[#FFC857] text-[#2D1E12] px-6 py-2 rounded-full font-bold hover:scale-105 transition-transform shadow-lg shadow-orange-500/20">
                Mulai Sinau
              </Link>
            </>
          ) : !loading && isLoggedIn ? (
            <div ref={userDropdownRef} className="relative">
              <button
                onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                className="flex items-center gap-2.5 bg-white/10 hover:bg-white/20 rounded-full pl-2 pr-4 py-1.5 transition-colors"
              >
                {/* Avatar */}
                <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-[#FF7F3F] flex-shrink-0">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt={displayName} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#FF7F3F] to-[#FFC857] flex items-center justify-center text-[#2D1E12] font-bold text-sm">
                      {initials}
                    </div>
                  )}
                </div>
                <span className="text-white font-medium text-sm max-w-[100px] truncate">
                  {isGuest ? `🎮 ${displayName}` : displayName}
                </span>
                <ChevronDown size={14} className={`text-white/70 transition-transform ${isUserDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {/* User Dropdown */}
              <div className={`absolute right-0 top-full mt-2 w-52 bg-[#2D1E12] border border-[#FF7F3F]/30 rounded-2xl shadow-xl overflow-hidden transition-all duration-200 origin-top-right ${isUserDropdownOpen ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"}`}>
                {/* User info */}
                <div className="px-4 py-3 border-b border-white/10">
                  <p className="text-white font-bold text-sm truncate">{displayName}</p>
                  {isGuest ? (
                    <p className="text-[#FFC857] text-xs mt-0.5">👤 Mode Tamu</p>
                  ) : (
                    <p className="text-white/40 text-xs mt-0.5 truncate">{user?.email}</p>
                  )}
                </div>

                {!isGuest && (
                  <Link
                    href="/profile"
                    onClick={() => setIsUserDropdownOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 text-white/80 hover:bg-white/10 hover:text-[#FF7F3F] transition-colors text-sm"
                  >
                    <Settings size={16} />
                    Edit Profil
                  </Link>
                )}

                <button
                  onClick={() => { signOut(); setIsUserDropdownOpen(false); }}
                  className="w-full flex items-center gap-3 px-4 py-3 text-white/80 hover:bg-white/10 hover:text-red-400 transition-colors text-sm"
                >
                  <LogOut size={16} />
                  Keluar
                </button>
              </div>
            </div>
          ) : (
            // Loading skeleton
            <div className="w-24 h-9 rounded-full bg-white/10 animate-pulse" />
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          ref={hamburgerRef}
          className="md:hidden flex flex-col justify-center items-center gap-1.5 w-8 h-8 focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span className={`w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${isMobileMenuOpen ? "rotate-45 translate-y-1" : ""}`} />
          <span className={`w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${isMobileMenuOpen ? "-rotate-45 -translate-y-1" : ""}`} />
        </button>

        {/* Mobile Menu Dropdown */}
        <div
          ref={mobileMenuRef}
          className={`absolute top-full left-0 mt-4 w-full bg-[#2D1E12]/95 backdrop-blur-md border border-[#FF7F3F]/30 rounded-2xl p-4 flex flex-col gap-2 transition-all duration-300 origin-top md:hidden ${isMobileMenuOpen ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"}`}
        >
          {/* Mobile Features Accordion */}
          <div>
            <button
              onClick={() => setIsMobileFeaturesOpen(!isMobileFeaturesOpen)}
              className="flex items-center justify-between w-full text-white/90 font-medium py-2 px-2 hover:bg-white/5 rounded-lg transition-colors"
            >
              Fitur <ChevronDown size={16} className={`transition-transform duration-200 ${isMobileFeaturesOpen ? "rotate-180" : ""}`} />
            </button>
            <div className={`overflow-hidden transition-all duration-300 ${isMobileFeaturesOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
              <div className="flex flex-col pl-4 py-1 space-y-1 border-l border-white/10 ml-4 mt-1">
                <Link href="/features" className="px-4 py-2 text-white/70 hover:text-[#FF7F3F] text-sm block">Semua Fitur</Link>
                <Link href="/njawi-look" className="px-4 py-2 text-white/70 hover:text-[#FF7F3F] text-sm block">Njawi Look</Link>
                <Link href="/aksara-lab" className="px-4 py-2 text-white/70 hover:text-[#FF7F3F] text-sm block">Aksara Lab</Link>
                <Link href="/pepak-battle" className="px-4 py-2 text-white/70 hover:text-[#FF7F3F] text-sm block">Pepak Battle</Link>
                <Link href="/auto-alus" className="px-4 py-2 text-white/70 hover:text-[#FF7F3F] text-sm block">Auto Alus</Link>
                <Link href="/flash-jowo" className="px-4 py-2 text-white/70 hover:text-[#FF7F3F] text-sm block">Flash Jowo</Link>
                <Link href="/tembang-macapat" className="px-4 py-2 text-white/70 hover:text-[#FF7F3F] text-sm block">Tembang Macapat</Link>
                <Link href="/tanding-jowo" className="px-4 py-2 text-white/70 hover:text-[#FF7F3F] text-sm block">Tanding Jowo</Link>
              </div>
            </div>
          </div>

          <Link href="/#alasan" className="text-white/90 font-medium py-2 px-2 hover:bg-white/5 rounded-lg transition-colors">Alasan</Link>
          <Link href="/about" className="text-white/90 font-medium py-2 px-2 hover:bg-white/5 rounded-lg transition-colors">Tentang</Link>

          <div className="h-px bg-white/10 my-2" />

          {/* Mobile Auth */}
          {!loading && !isLoggedIn ? (
            <>
              <button
                onClick={() => { setShowAuthModal(true); setIsMobileMenuOpen(false); }}
                className="flex items-center gap-2 text-white/90 font-medium py-2 px-2 hover:bg-white/5 rounded-lg transition-colors"
              >
                <LogIn size={16} />
                Masuk
              </button>
              <Link href="/features" className="bg-gradient-to-r from-[#FF7F3F] to-[#FFC857] text-[#2D1E12] px-6 py-2 rounded-full font-bold hover:scale-105 transition-transform shadow-lg shadow-orange-500/20 text-center">
                Mulai Sinau
              </Link>
            </>
          ) : !loading && isLoggedIn ? (
            <>
              <div className="flex items-center gap-3 px-2 py-2">
                <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-[#FF7F3F]">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt={displayName} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#FF7F3F] to-[#FFC857] flex items-center justify-center text-[#2D1E12] font-bold">
                      {initials}
                    </div>
                  )}
                </div>
                <div>
                  <p className="text-white font-bold text-sm">{displayName}</p>
                  {isGuest && <p className="text-[#FFC857] text-xs">Mode Tamu</p>}
                </div>
              </div>
              {!isGuest && (
                <Link href="/profile" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-2 text-white/80 font-medium py-2 px-2 hover:bg-white/5 rounded-lg transition-colors">
                  <Settings size={16} />
                  Edit Profil
                </Link>
              )}
              <button
                onClick={() => { signOut(); setIsMobileMenuOpen(false); }}
                className="flex items-center gap-2 text-red-400 font-medium py-2 px-2 hover:bg-white/5 rounded-lg transition-colors"
              >
                <LogOut size={16} />
                Keluar
              </button>
            </>
          ) : null}
        </div>
      </nav>

      {/* Auth Modal (global) */}
      {showAuthModal && (
        <AuthModal onClose={() => setShowAuthModal(false)} />
      )}

      {/* Username Setup Modal for Google users */}
      {showUsernameSetup && user && (
        <UsernameSetupModal userId={user.id} onClose={() => setShowUsernameSetup(false)} />
      )}
    </>
  );
}
