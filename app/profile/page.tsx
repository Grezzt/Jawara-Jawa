"use client";
// app/profile/page.tsx — Halaman Edit Profil

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import NavbarLanding from "@/components/NavbarLanding";
import Footer from "@/components/Footer";
import { useAuth } from "@/hooks/useAuth";
import {
  User, AtSign, Mail, Lock, Eye, EyeOff, Camera,
  Loader2, Check, AlertCircle, Edit3, Shield, Trash2
} from "lucide-react";
import { supabaseClient } from "@/lib/supabaseClient";

export default function ProfilePage() {
  const router = useRouter();
  const { user, profile, loading, refetchProfile, isGuest } = useAuth();

  // Form state
  const [displayName, setDisplayName] = useState("");
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Password change state
  const [currentPass, setCurrentPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [showPasses, setShowPasses] = useState({ current: false, new: false, confirm: false });
  const [savingPass, setSavingPass] = useState(false);
  const [passMsg, setPassMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Avatar
  const fileRef = useRef<HTMLInputElement>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [avatarMsg, setAvatarMsg] = useState<string | null>(null);

  // Redirect if not logged in
  useEffect(() => {
    if (!loading && !user) {
      router.push("/");
    }
  }, [loading, user, router]);

  // Populate form from profile
  useEffect(() => {
    if (profile) {
      setDisplayName(profile.display_name || "");
      setUsername(profile.username || "");
      setBio(profile.bio || "");
    }
  }, [profile]);

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaveMsg(null);
    try {
      const res = await fetch("/api/profile/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, display_name: displayName, bio }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal menyimpan");
      await refetchProfile();
      setSaveMsg({ type: "success", text: "Profil berhasil disimpan!" });
    } catch (err: any) {
      setSaveMsg({ type: "error", text: err.message || "Gagal menyimpan profil." });
    } finally {
      setSaving(false);
    }
  }

  async function handleSavePassword(e: React.FormEvent) {
    e.preventDefault();
    setPassMsg(null);
    if (newPass !== confirmPass) {
      setPassMsg({ type: "error", text: "Password baru tidak cocok." });
      return;
    }
    if (newPass.length < 6) {
      setPassMsg({ type: "error", text: "Password baru minimal 6 karakter." });
      return;
    }
    setSavingPass(true);
    try {
      const { error } = await supabaseClient.auth.updateUser({ password: newPass });
      if (error) throw error;
      setPassMsg({ type: "success", text: "Password berhasil diubah!" });
      setCurrentPass(""); setNewPass(""); setConfirmPass("");
    } catch (err: any) {
      setPassMsg({ type: "error", text: err.message || "Gagal mengubah password." });
    } finally {
      setSavingPass(false);
    }
  }

  async function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    // Preview
    const reader = new FileReader();
    reader.onload = (ev) => setAvatarPreview(ev.target?.result as string);
    reader.readAsDataURL(file);

    setUploadingAvatar(true);
    setAvatarMsg(null);
    try {
      const formData = new FormData();
      formData.append("avatar", file);
      const res = await fetch("/api/profile/upload-avatar", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload gagal");
      await refetchProfile();
      setAvatarMsg("Foto profil berhasil diperbarui!");
    } catch (err: any) {
      setAvatarMsg(err.message || "Upload gagal.");
      setAvatarPreview(null);
    } finally {
      setUploadingAvatar(false);
    }
  }

  // Provider-based checks
  const isGoogleUser = profile?.provider === "google";
  const isEmailUser = profile?.provider === "email" || !profile?.provider;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FFF5E4] flex items-center justify-center">
        <Loader2 size={40} className="animate-spin text-[#FF7F3F]" />
      </div>
    );
  }

  if (!user) return null;

  const currentAvatar = avatarPreview || profile?.avatar_url;
  const initials = (profile?.display_name || profile?.username || "U").charAt(0).toUpperCase();

  return (
    <>
      <NavbarLanding />

      <main className="min-h-screen bg-[#FFF5E4] pt-36 pb-20 px-4">
        {/* Dot pattern */}
        <div
          className="fixed inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(#2D1E12 1px, transparent 1px)", backgroundSize: "24px 24px" }}
        />

        <div className="max-w-2xl mx-auto relative z-10">
          {/* ── Header ─────────────────────────────────── */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-x-2 px-4 py-2 bg-[#FFC857] border-2 border-[#2D1E12] shadow-[4px_4px_0px_0px_#2D1E12] rounded-full mb-6">
              <User size={16} className="text-[#2D1E12]" />
              <span className="text-[#2D1E12] font-bold text-sm">Edit Profil</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-philosopher text-[#2D1E12] mb-2">
              Profil <span className="text-[#FF7F3F]">Kamu</span>
            </h1>
            {profile?.title && (
              <div className="mt-4 inline-block">
                <div className="px-6 py-2 bg-gradient-to-r from-[#FFD700] to-[#FFC857] border-3 border-[#2D1E12] rounded-full shadow-[4px_4px_0px_0px_#2D1E12]">
                  <p className="text-xl font-bold text-[#2D1E12]">
                    👑 {profile.title} 👑
                  </p>
                </div>
              </div>
            )}
            <p className="text-[#2D1E12]/60 mt-4">Perbarui info profilmu untuk ditampilkan saat bertanding</p>
          </div>

          {/* ── Avatar Card ─────────────────────────────────── */}
          <div className="bg-white rounded-[2rem] border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] p-8 mb-6">
            <h2 className="font-bold text-xl text-[#2D1E12] font-philosopher mb-6 flex items-center gap-2">
              <Camera size={20} className="text-[#FF7F3F]" />
              Foto Profil
            </h2>

            <div className="flex items-center gap-6">
              {/* Avatar display */}
              <div className="relative">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-[#2D1E12] shadow-[4px_4px_0px_0px_#FF7F3F]">
                  {currentAvatar ? (
                    <img src={currentAvatar} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#FF7F3F] to-[#FFC857] flex items-center justify-center text-[#2D1E12] font-bold text-3xl">
                      {initials}
                    </div>
                  )}
                </div>
                {uploadingAvatar && (
                  <div className="absolute inset-0 rounded-full bg-black/50 flex items-center justify-center">
                    <Loader2 size={24} className="animate-spin text-white" />
                  </div>
                )}
              </div>

              <div className="flex-1">
                <p className="text-[#2D1E12]/70 text-sm mb-3">JPG, PNG, atau GIF. Maksimal 5MB.</p>
                <div className="flex gap-3">
                  <button
                    onClick={() => fileRef.current?.click()}
                    disabled={uploadingAvatar}
                    className="flex items-center gap-2 px-4 py-2.5 bg-[#FF7F3F] text-white font-bold rounded-xl border-2 border-[#2D1E12] shadow-[3px_3px_0px_0px_#2D1E12] hover:shadow-[5px_5px_0px_0px_#2D1E12] transition-all disabled:opacity-60 text-sm"
                  >
                    <Camera size={16} />
                    {uploadingAvatar ? "Mengupload..." : "Pilih Foto"}
                  </button>
                </div>
                {avatarMsg && (
                  <p className={`text-sm mt-2 font-medium ${avatarMsg.includes("gagal") ? "text-red-500" : "text-green-600"}`}>
                    {avatarMsg}
                  </p>
                )}
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleAvatarChange}
                />
              </div>
            </div>
          </div>

          {/* ── Profile Info Card ────────────────────────────── */}
          <form onSubmit={handleSaveProfile} className="bg-white rounded-[2rem] border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] p-8 mb-6">
            <h2 className="font-bold text-xl text-[#2D1E12] font-philosopher mb-6 flex items-center gap-2">
              <Edit3 size={20} className="text-[#FF7F3F]" />
              Informasi Profil
            </h2>

            <div className="flex flex-col gap-5">
              {/* Display Name */}
              <div>
                <label className="block text-sm font-bold text-[#2D1E12] mb-2">Nama Tampil</label>
                <div className="relative">
                  <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#2D1E12]/40" />
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Nama yang akan ditampilkan"
                    maxLength={50}
                    className="w-full pl-10 pr-4 py-3 bg-[#FFF5E4] border-2 border-[#2D1E12] rounded-xl text-[#2D1E12] placeholder-[#2D1E12]/30 font-medium focus:outline-none focus:border-[#FF7F3F] transition-colors"
                  />
                </div>
              </div>

              {/* Username */}
              <div>
                <label className="block text-sm font-bold text-[#2D1E12] mb-2">
                  Username <span className="font-normal text-[#2D1E12]/50">(unik, untuk leaderboard)</span>
                </label>
                <div className="relative">
                  <AtSign size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#2D1E12]/40" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value.replace(/\s/g, ""))}
                    placeholder="username_kamu"
                    maxLength={30}
                    className="w-full pl-10 pr-4 py-3 bg-[#FFF5E4] border-2 border-[#2D1E12] rounded-xl text-[#2D1E12] placeholder-[#2D1E12]/30 font-medium focus:outline-none focus:border-[#FF7F3F] transition-colors"
                  />
                </div>
              </div>

              {/* Email (read-only) */}
              <div>
                <label className="block text-sm font-bold text-[#2D1E12] mb-2">Email</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#2D1E12]/40" />
                  <input
                    type="email"
                    value={user?.email || "—"}
                    disabled
                    className="w-full pl-10 pr-4 py-3 bg-[#2D1E12]/5 border-2 border-[#2D1E12]/20 rounded-xl text-[#2D1E12]/50 font-medium cursor-not-allowed"
                  />
                </div>
                <p className="text-xs text-[#2D1E12]/40 mt-1">Email tidak bisa diubah</p>
              </div>

              {/* Bio */}
              <div>
                <label className="block text-sm font-bold text-[#2D1E12] mb-2">Bio</label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Ceritakan sedikit tentang dirimu..."
                  maxLength={200}
                  rows={3}
                  className="w-full px-4 py-3 bg-[#FFF5E4] border-2 border-[#2D1E12] rounded-xl text-[#2D1E12] placeholder-[#2D1E12]/30 font-medium focus:outline-none focus:border-[#FF7F3F] transition-colors resize-none"
                />
                <p className="text-xs text-[#2D1E12]/40 text-right mt-1">{bio.length}/200</p>
              </div>

              {/* Save msg */}
              {saveMsg && (
                <div className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium ${
                  saveMsg.type === "success"
                    ? "bg-green-50 border-green-300 text-green-700"
                    : "bg-red-50 border-red-200 text-red-600"
                }`}>
                  {saveMsg.type === "success" ? <Check size={16} /> : <AlertCircle size={16} />}
                  {saveMsg.text}
                </div>
              )}

              <button
                type="submit"
                disabled={saving}
                className="w-full py-3.5 bg-[#2D1E12] text-white font-bold rounded-xl border-2 border-[#2D1E12] shadow-[3px_3px_0px_0px_#FF7F3F] hover:shadow-[5px_5px_0px_0px_#FF7F3F] transition-all disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {saving ? <Loader2 size={18} className="animate-spin" /> : <Check size={18} />}
                {saving ? "Menyimpan..." : "Simpan Perubahan"}
              </button>
            </div>
          </form>

          {/* ── Password Card (only for email users) ─────────── */}
          {isEmailUser && !isGuest && (
            <form onSubmit={handleSavePassword} className="bg-white rounded-[2rem] border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] p-8 mb-6">
              <h2 className="font-bold text-xl text-[#2D1E12] font-philosopher mb-6 flex items-center gap-2">
                <Lock size={20} className="text-[#FF7F3F]" />
                Ubah Password
              </h2>

              <div className="flex flex-col gap-4">
                {[
                  { label: "Password Baru", value: newPass, setValue: setNewPass, key: "new" as const },
                  { label: "Konfirmasi Password Baru", value: confirmPass, setValue: setConfirmPass, key: "confirm" as const },
                ].map(({ label, value, setValue, key }) => (
                  <div key={key}>
                    <label className="block text-sm font-bold text-[#2D1E12] mb-2">{label}</label>
                    <div className="relative">
                      <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#2D1E12]/40" />
                      <input
                        type={showPasses[key] ? "text" : "password"}
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        placeholder="••••••••"
                        minLength={6}
                        className="w-full pl-10 pr-12 py-3 bg-[#FFF5E4] border-2 border-[#2D1E12] rounded-xl text-[#2D1E12] placeholder-[#2D1E12]/30 font-medium focus:outline-none focus:border-[#FF7F3F] transition-colors"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPasses((p) => ({ ...p, [key]: !p[key] }))}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#2D1E12]/40 hover:text-[#2D1E12] transition-colors"
                      >
                        {showPasses[key] ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>
                ))}

                {passMsg && (
                  <div className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium ${
                    passMsg.type === "success"
                      ? "bg-green-50 border-green-300 text-green-700"
                      : "bg-red-50 border-red-200 text-red-600"
                  }`}>
                    {passMsg.type === "success" ? <Check size={16} /> : <AlertCircle size={16} />}
                    {passMsg.text}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={savingPass}
                  className="w-full py-3.5 bg-[#FF7F3F] text-white font-bold rounded-xl border-2 border-[#2D1E12] shadow-[3px_3px_0px_0px_#2D1E12] hover:shadow-[5px_5px_0px_0px_#2D1E12] transition-all disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {savingPass ? <Loader2 size={18} className="animate-spin" /> : <Lock size={18} />}
                  {savingPass ? "Menyimpan..." : "Ubah Password"}
                </button>
              </div>
            </form>
          )}

          {/* Google user password note */}
          {isGoogleUser && (
            <div className="bg-white rounded-[2rem] border-4 border-[#2D1E12] shadow-[8px_8px_0px_0px_#2D1E12] p-6 mb-6">
              <div className="flex items-center gap-3">
                <Shield size={20} className="text-[#FFC857]" />
                <div>
                  <p className="font-bold text-[#2D1E12] text-sm">Login dengan Google</p>
                  <p className="text-[#2D1E12]/50 text-xs mt-0.5">Password dikelola oleh Google. Kamu tidak bisa mengubah password di sini.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
