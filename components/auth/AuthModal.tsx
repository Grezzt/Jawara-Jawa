"use client";
// components/auth/AuthModal.tsx
// Modal utama dengan 3 tab: Masuk, Daftar, Masuk sebagai Tamu

import { useState, useEffect, useRef } from "react";
import { X, LogIn, UserPlus, User, Loader2, Eye, EyeOff, Mail, Lock, AtSign, Chrome } from "lucide-react";
import { supabaseClient } from "@/lib/supabaseClient";
import { useAuthStore } from "@/store/authStore";
import { useAuth } from "@/hooks/useAuth";

type Tab = "login" | "register" | "guest";

interface Props {
  onClose: () => void;
  onSuccess?: () => void;
  context?: "multiplayer" | "general";
}

export default function AuthModal({ onClose, onSuccess, context }: Props) {
  const [tab, setTab] = useState<Tab>("login");
  const setShowAuth = useAuthStore((s) => s.setShowAuthModal);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Close on overlay click
  function handleOverlayClick(e: React.MouseEvent) {
    if (e.target === overlayRef.current) onClose();
  }

  // Prevent body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const tabs = [
    { id: "login" as Tab, icon: LogIn, label: "Masuk" },
    { id: "register" as Tab, icon: UserPlus, label: "Daftar" },
    { id: "guest" as Tab, icon: User, label: "Tamu" },
  ];

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={handleOverlayClick}
    >
      <div className="bg-[#FFF5E4] rounded-[2rem] border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] w-full max-w-md relative overflow-hidden">
        {/* Header */}
        <div className="bg-[#2D1E12] px-8 py-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white font-philosopher">
              {context === "multiplayer" ? "Masuk untuk Bermain" : "Selamat Datang!"}
            </h2>
            <p className="text-white/60 text-sm mt-1">
              {context === "multiplayer"
                ? "Login atau masuk sebagai tamu untuk bermain multiplayer"
                : "Bergabung dengan komunitas Jawara Jawa"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <X size={20} className="text-white" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mx-6 mt-6 bg-white border-2 border-[#2D1E12] rounded-xl p-1 shadow-[2px_2px_0px_0px_#2D1E12]">
          {tabs.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-bold transition-all ${
                tab === id
                  ? "bg-[#FF7F3F] text-white shadow-[2px_2px_0px_0px_#2D1E12]"
                  : "text-[#2D1E12]/60 hover:text-[#2D1E12]"
              }`}
            >
              <Icon size={15} />
              {label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="px-8 py-6">
          {tab === "login" && <LoginForm onSuccess={onSuccess} />}
          {tab === "register" && <RegisterForm onSuccess={onSuccess} />}
          {tab === "guest" && <GuestForm onSuccess={onSuccess} />}
        </div>
      </div>
    </div>
  );
}

// ─── Login Form ───────────────────────────────────────────────────────────────

function LoginForm({ onSuccess }: { onSuccess?: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const setShowAuth = useAuthStore((s) => s.setShowAuthModal);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
      if (error) throw error;
      setShowAuth(false);
      onSuccess?.();
    } catch (err: any) {
      setError(err.message || "Login gagal. Coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setLoading(true);
    const { error } = await supabaseClient.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) {
      setError(error.message);
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleLogin} className="flex flex-col gap-4">
      {/* Google OAuth */}
      <button
        type="button"
        onClick={handleGoogle}
        disabled={loading}
        className="w-full flex items-center justify-center gap-3 py-3 bg-white border-2 border-[#2D1E12] rounded-xl font-bold text-[#2D1E12] hover:bg-[#FFF5E4] shadow-[3px_3px_0px_0px_#2D1E12] hover:shadow-[5px_5px_0px_0px_#2D1E12] transition-all disabled:opacity-60"
      >
        <GoogleIcon />
        Masuk dengan Google
      </button>

      <div className="flex items-center gap-3 text-[#2D1E12]/30">
        <div className="flex-1 h-px bg-[#2D1E12]/20" />
        <span className="text-xs font-medium">atau</span>
        <div className="flex-1 h-px bg-[#2D1E12]/20" />
      </div>

      <div className="relative">
        <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#2D1E12]/40" />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
          className="w-full pl-10 pr-4 py-3 bg-white border-2 border-[#2D1E12] rounded-xl text-[#2D1E12] placeholder-[#2D1E12]/40 font-medium focus:outline-none focus:border-[#FF7F3F] transition-colors"
        />
      </div>

      <div className="relative">
        <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#2D1E12]/40" />
        <input
          type={showPass ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
          className="w-full pl-10 pr-12 py-3 bg-white border-2 border-[#2D1E12] rounded-xl text-[#2D1E12] placeholder-[#2D1E12]/40 font-medium focus:outline-none focus:border-[#FF7F3F] transition-colors"
        />
        <button
          type="button"
          onClick={() => setShowPass(!showPass)}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#2D1E12]/40 hover:text-[#2D1E12] transition-colors"
        >
          {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>

      {error && (
        <p className="text-red-500 text-sm font-medium bg-red-50 border border-red-200 rounded-xl px-4 py-3">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 bg-[#2D1E12] text-white font-bold rounded-xl border-2 border-[#2D1E12] shadow-[3px_3px_0px_0px_#FF7F3F] hover:shadow-[5px_5px_0px_0px_#FF7F3F] transition-all disabled:opacity-60 flex items-center justify-center gap-2"
      >
        {loading ? <Loader2 size={18} className="animate-spin" /> : <LogIn size={18} />}
        {loading ? "Memproses..." : "Masuk"}
      </button>
    </form>
  );
}

// ─── Register Form ────────────────────────────────────────────────────────────

function RegisterForm({ onSuccess }: { onSuccess?: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const setShowAuth = useAuthStore((s) => s.setShowAuthModal);

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (username.length < 3) {
      setError("Username minimal 3 karakter.");
      return;
    }
    if (password.length < 6) {
      setError("Password minimal 6 karakter.");
      return;
    }
    setLoading(true);
    try {
      // Check username uniqueness first
      const { data: existing } = await supabaseClient
        .from("profiles")
        .select("id")
        .eq("username", username.toLowerCase())
        .single();

      if (existing) {
        setError("Username sudah dipakai. Pilih yang lain.");
        return;
      }

      const { data, error: signUpError } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
          data: {
            display_name: username,
            username: username.toLowerCase(),
          },
        },
      });

      if (signUpError) throw signUpError;

      // Insert profile immediately (trigger might not catch username)
      if (data.user) {
        await supabaseClient.from("profiles").upsert({
          id: data.user.id,
          username: username.toLowerCase(),
          display_name: username,
          email,
          provider: "email",
          is_guest: false,
        });
        setShowAuth(false);
        onSuccess?.();
      } else {
        // Email confirmation required
        setSuccess(true);
      }
    } catch (err: any) {
      setError(err.message || "Pendaftaran gagal. Coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="text-center py-6">
        <div className="w-16 h-16 bg-green-100 border-2 border-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <Mail size={32} className="text-green-600" />
        </div>
        <h3 className="font-bold text-xl text-[#2D1E12] font-philosopher mb-2">Cek Email Kamu!</h3>
        <p className="text-[#2D1E12]/60 text-sm">
          Kami kirim link konfirmasi ke <strong>{email}</strong>. Klik link tersebut untuk mengaktifkan akun.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleRegister} className="flex flex-col gap-4">
      <div className="relative">
        <AtSign size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#2D1E12]/40" />
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value.replace(/\s/g, ""))}
          placeholder="Username (min. 3 karakter)"
          required
          maxLength={30}
          className="w-full pl-10 pr-4 py-3 bg-white border-2 border-[#2D1E12] rounded-xl text-[#2D1E12] placeholder-[#2D1E12]/40 font-medium focus:outline-none focus:border-[#FF7F3F] transition-colors"
        />
      </div>

      <div className="relative">
        <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#2D1E12]/40" />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
          className="w-full pl-10 pr-4 py-3 bg-white border-2 border-[#2D1E12] rounded-xl text-[#2D1E12] placeholder-[#2D1E12]/40 font-medium focus:outline-none focus:border-[#FF7F3F] transition-colors"
        />
      </div>

      <div className="relative">
        <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#2D1E12]/40" />
        <input
          type={showPass ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password (min. 6 karakter)"
          required
          className="w-full pl-10 pr-12 py-3 bg-white border-2 border-[#2D1E12] rounded-xl text-[#2D1E12] placeholder-[#2D1E12]/40 font-medium focus:outline-none focus:border-[#FF7F3F] transition-colors"
        />
        <button
          type="button"
          onClick={() => setShowPass(!showPass)}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#2D1E12]/40 hover:text-[#2D1E12] transition-colors"
        >
          {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>

      {error && (
        <p className="text-red-500 text-sm font-medium bg-red-50 border border-red-200 rounded-xl px-4 py-3">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 bg-[#FF7F3F] text-white font-bold rounded-xl border-2 border-[#2D1E12] shadow-[3px_3px_0px_0px_#2D1E12] hover:shadow-[5px_5px_0px_0px_#2D1E12] transition-all disabled:opacity-60 flex items-center justify-center gap-2"
      >
        {loading ? <Loader2 size={18} className="animate-spin" /> : <UserPlus size={18} />}
        {loading ? "Mendaftar..." : "Buat Akun"}
      </button>
    </form>
  );
}

// ─── Guest Form ───────────────────────────────────────────────────────────────

function GuestForm({ onSuccess }: { onSuccess?: () => void }) {
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const { loginAsGuest } = useAuth();
  const setShowAuth = useAuthStore((s) => s.setShowAuthModal);

  async function handleGuest(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      // Jika kosong → auto-generate nama (dilakukan di dalam loginAsGuest)
      await loginAsGuest(username.trim() || undefined);
      setShowAuth(false);
      onSuccess?.();
    } catch (err: any) {
      // loginAsGuest tidak throw, tapi jaga-jaga
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleGuest} className="flex flex-col gap-4">
      <div className="bg-[#FFC857]/20 border border-[#FFC857] rounded-xl px-4 py-3 text-sm text-[#2D1E12] font-medium">
        🎮 Masuk sebagai tamu — langsung bermain tanpa akun! Kosongkan nama untuk nama otomatis.
      </div>

      <div className="relative">
        <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#2D1E12]/40" />
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Nama tampil (opsional)"
          maxLength={30}
          className="w-full pl-10 pr-4 py-3 bg-white border-2 border-[#2D1E12] rounded-xl text-[#2D1E12] placeholder-[#2D1E12]/40 font-medium focus:outline-none focus:border-[#FF7F3F] transition-colors"
        />
      </div>

      <p className="text-xs text-[#2D1E12]/50">
        Jika dikosongkan, nama akan digenerate otomatis: <strong>JawaraJawa-01</strong>
      </p>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 bg-[#FFC857] text-[#2D1E12] font-bold rounded-xl border-2 border-[#2D1E12] shadow-[3px_3px_0px_0px_#2D1E12] hover:shadow-[5px_5px_0px_0px_#2D1E12] transition-all disabled:opacity-60 flex items-center justify-center gap-2"
      >
        {loading ? <Loader2 size={18} className="animate-spin" /> : <User size={18} />}
        {loading ? "Memproses..." : "Masuk sebagai Tamu"}
      </button>
    </form>
  );
}


// ─── Google Icon SVG ──────────────────────────────────────────────────────────

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}
