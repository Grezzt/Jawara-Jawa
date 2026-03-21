"use client";
// components/auth/UsernameSetupModal.tsx
// Modal untuk Google users yang belum punya username

import { useState } from "react";
import { AtSign, Loader2, Check } from "lucide-react";
import { supabaseClient } from "@/lib/supabaseClient";
import { useAuthStore } from "@/store/authStore";

interface Props {
  userId: string;
  onClose: () => void;
}

export default function UsernameSetupModal({ userId, onClose }: Props) {
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const setShowUsernameSetup = useAuthStore((s) => s.setShowUsernameSetup);
  const setProfile = useAuthStore((s) => s.setProfile);
  const profile = useAuthStore((s) => s.profile);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const clean = username.trim().toLowerCase().replace(/[^a-z0-9_]/g, "");
    if (clean.length < 3) {
      setError("Username minimal 3 karakter (huruf, angka, underscore).");
      return;
    }
    setLoading(true);
    try {
      // Check uniqueness
      const { data: existing } = await supabaseClient
        .from("profiles")
        .select("id")
        .eq("username", clean)
        .single();

      if (existing) {
        setError("Username sudah dipakai. Coba yang lain.");
        return;
      }

      const { error: upErr } = await supabaseClient
        .from("profiles")
        .update({ username: clean })
        .eq("id", userId);

      if (upErr) throw upErr;

      if (profile) {
        setProfile({ ...profile, username: clean });
      }

      setShowUsernameSetup(false);
      onClose();
    } catch (err: any) {
      setError(err.message || "Gagal menyimpan username.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[9999] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#FFF5E4] rounded-[2rem] border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] w-full max-w-sm overflow-hidden">
        <div className="bg-[#2D1E12] px-8 py-6">
          <h2 className="text-2xl font-bold text-white font-philosopher">Pilih Username! 🎯</h2>
          <p className="text-white/60 text-sm mt-1">
            Username kamu akan tampil saat bertanding
          </p>
        </div>

        <form onSubmit={handleSubmit} className="px-8 py-6 flex flex-col gap-4">
          <div className="relative">
            <AtSign size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#2D1E12]/40" />
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value.replace(/\s/g, ""))}
              placeholder="username_kamu"
              required
              maxLength={30}
              autoFocus
              className="w-full pl-10 pr-4 py-3 bg-white border-2 border-[#2D1E12] rounded-xl text-[#2D1E12] placeholder-[#2D1E12]/40 font-medium focus:outline-none focus:border-[#FF7F3F] transition-colors"
            />
          </div>

          <p className="text-xs text-[#2D1E12]/50">
            Hanya huruf kecil, angka, dan underscore. Min. 3 karakter.
          </p>

          {error && (
            <p className="text-red-500 text-sm font-medium bg-red-50 border border-red-200 rounded-xl px-4 py-3">
              {error}
            </p>
          )}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => {
                setShowUsernameSetup(false);
                onClose();
              }}
              className="flex-1 py-3 bg-white text-[#2D1E12]/60 font-bold rounded-xl border-2 border-[#2D1E12]/30 hover:border-[#2D1E12] transition-all"
            >
              Lewati
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-3 bg-[#FF7F3F] text-white font-bold rounded-xl border-2 border-[#2D1E12] shadow-[3px_3px_0px_0px_#2D1E12] hover:shadow-[5px_5px_0px_0px_#2D1E12] transition-all disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : <Check size={18} />}
              {loading ? "Menyimpan..." : "Simpan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
